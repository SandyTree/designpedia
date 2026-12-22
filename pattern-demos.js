/* Demonstrations for the interface patterns in patterns-content.js. Layout, comics, and icon demos register themselves on the same object. */
window.DesignpediaPatternDemos=(() => {
  const demos={};
  const frame=({title,lead,controls='',body,foot,className=''})=>`<div class="demo pattern-demo ${className}"><header class="demo-header"><div><h2>${title}</h2><p>${lead}</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="pattern-controls">${controls}</div>${body}</div><footer class="demo-bottom"><span>${foot}</span></footer></div>`;
  const segments=(key,legend,options,current)=>`<fieldset class="heatmap-field"><legend>${legend}</legend><div class="heatmap-segments">${options.map(([value,label])=>`<button type="button" data-set="${key}" data-option="${value}" aria-pressed="${String(value)===String(current)}">${label}</button>`).join('')}</div></fieldset>`;
  const range=(key,label,min,max,value,unit='')=>`<label class="pattern-range">${label}<output data-output="${key}">${value}${unit}</output><input type="range" data-range="${key}" data-unit="${unit}" min="${min}" max="${max}" value="${value}"></label>`;
  /* Buttons and sliders share one settings object; render runs after every change. */
  function bind(root,settings,render){
    root.querySelectorAll('[data-set]').forEach(button=>button.addEventListener('click',()=>{
      settings[button.dataset.set]=button.dataset.option;
      root.querySelectorAll(`[data-set="${button.dataset.set}"]`).forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
      render(button.dataset.set);
    }));
    root.querySelectorAll('[data-range]').forEach(input=>input.addEventListener('input',()=>{
      settings[input.dataset.range]=Number(input.value);
      root.querySelector(`[data-output="${input.dataset.range}"]`).textContent=input.value+input.dataset.unit;
      render(input.dataset.range);
    }));
    render();
  }
  const portraits=[['Ada','#f2b8a0','#5b2d3c',0],['Bo','#d99a6c','#1f2a44',1],['Chidi','#8a5a3c','#20201f',2],['Dalia','#f0c7a8','#b5502c',3],['Eun','#f4d2b5','#2b2b3a',0],['Farah','#c98d63','#3a2350',3],['Gus','#f3c3ab','#c99a3b',1],['Hana','#eec3a0','#27344f',2],['Ivo','#a86f4a','#40231a',1],['June','#f6cdb6','#7b3f63',0],['Kai','#d9a27a','#2d4a44',2],['Lea','#efbd9d','#91502b',3]];
  const backs=['#cfd3fb','#f6d9b8','#c9e2d2','#f0cfe0'];
  function portrait(index){
    const [name,skin,hair,style]=portraits[index];
    const shape=['<path d="M22 46Q20 18 50 18T78 46V74H70V44Q50 40 38 32Q32 42 30 46V74H22Z"/>','<path d="M27 42Q26 20 50 20T73 42Q62 30 50 32T27 42Z"/>','<circle cx="50" cy="24" r="12"/><path d="M27 44Q28 24 50 24T73 44Q60 34 50 34T27 44Z"/>','<path d="M24 44Q22 17 52 18T77 50Q80 66 72 72Q74 50 64 36Q46 44 30 40Q26 58 29 72Q20 62 24 44Z"/>'][style];
    return {name,svg:`<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${backs[index%4]}"/><path d="M18 100Q20 76 50 76T82 100Z" fill="${hair}" opacity=".75"/><rect x="42" y="62" width="16" height="20" rx="7" fill="${skin}"/><ellipse cx="50" cy="49" rx="21" ry="24" fill="${skin}"/><g fill="${hair}">${shape}</g><g fill="#2a2433"><circle cx="42" cy="51" r="2.2"/><circle cx="58" cy="51" r="2.2"/></g><path d="M44 61Q50 65 56 61" fill="none" stroke="#2a2433" stroke-width="1.8" stroke-linecap="round"/></svg>`};
  }

  demos['icon-recipe']=(root,{icon})=>{
    const parts={shade:['umbrella','Shade'],mist:['droplet','Mist'],recover:['plant','Recovery']};
    const token=(id,small='')=>`<span class="recipe-token ${small}">${icon(parts[id][0])}<b>${parts[id][1]}</b></span>`;
    const settings={labels:'on',logic:'words'};
    root.innerHTML=frame({title:'Rescue a wilting plant.',lead:'Remove the labels or the connectors, and see how much of the sentence survives.',className:'recipe-demo',
      controls:segments('labels','Labels',[['on','Icons and words'],['off','Icons only']],'on')+segments('logic','Connectors',[['words','“or” and arrow'],['none','None']],'words'),
      body:`<div class="recipe-row" role="img" aria-label="Shade or mist, then recovery">${token('shade')}<span class="recipe-or">or</span>${token('mist')}<span class="recipe-arrow">→</span>${token('recover')}</div><p class="pattern-reading" data-reading aria-live="polite"></p><ol class="recipe-steps">${[['shade','Move it out of direct sun','Two or three hours of shade is often enough for soft leaves.'],['mist','Or cool the leaves','A light mist helps when the plant is too heavy to move.'],['recover','Wait before watering again','Leaves lift first. Check the soil before you add more water.']].map(([id,title,text])=>`<li>${token(id,'small')}<div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}</ol>`,
      foot:'The same icons return beside each step, so the row works as a key. Invented example, not plant-care advice.'});
    bind(root,settings,()=>{
      const demo=root.querySelector('.recipe-demo');demo.dataset.labels=settings.labels;demo.dataset.logic=settings.logic;
      root.querySelector('[data-reading]').textContent=settings.logic==='none'?(settings.labels==='on'?'Now it is a list. Do you need all three? In which order?':'Three symbols with no words and no relationship. Almost anything could be meant.'):(settings.labels==='on'?'Reads as: shade or mist, then recovery.':'The logic is visible, but is the umbrella about rain, sun, or insurance?');
    });
  };

  demos['faded-text-preview']=root=>{
    const settings={cue:'fade',lines:3};let open=false;
    root.innerHTML=frame({title:'Where should the text stop?',lead:'Change the ending and the number of visible lines, then open the passage.',
      controls:segments('cue','Ending',[['fade','Fade'],['ellipsis','Ellipsis'],['cut','Hard cut']],'fade')+range('lines','Visible lines',1,6,3),
      body:`<article class="fade-card"><p class="eyebrow">Lighthouse keeper’s log</p><h3>The lamp that burned blue</h3><p id="fade-text" class="fade-text"><strong>For eleven nights in March the lamp at Harrow Point burned blue, and nobody on the island agreed why.</strong> The keeper blamed the oil. The harbour master blamed the keeper. A visiting botanist collected salt from the glass, wrote three pages about it, and left on the morning boat without telling anyone what she had found. On the twelfth night the flame turned yellow again. The keeper cleaned the lens, noted the hour, and underlined it twice. Years later the three pages turned up inside a book about seaweed, with one sentence circled: it was never the lamp.</p><button type="button" class="demo-action" data-fade-toggle aria-expanded="false" aria-controls="fade-text">Read the full entry</button></article><p class="pattern-reading" data-reading></p>`,
      foot:'A button, not hover, so it works with touch and keyboard. Original sample text.'});
    const text=root.querySelector('#fade-text'),toggle=root.querySelector('[data-fade-toggle]');
    const show=()=>{
      text.className='fade-text '+(open?'open':settings.cue);text.style.setProperty('--lines',settings.lines);
      toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Show less':'Read the full entry';
      root.querySelector('[data-reading]').textContent=open?'The text opens in place, and the same button closes it.':settings.lines<2?'One line is not enough to finish the opening sentence, so it cannot make its case.':{fade:'The last line dissolves: there is more, and it starts here.',ellipsis:'Compact and familiar, but easy to read as an ending in a story.',cut:'Without a cue, the text can look complete or broken.'}[settings.cue];
    };
    toggle.addEventListener('click',()=>{open=!open;show();});
    bind(root,settings,()=>{open=false;show();});
  };

  demos['countdown-chips']=(root,{icon,announce})=>{
    const cycles={daily:{name:'Daily reset',full:86400,left:38732,circle:'one day'},sale:{name:'Sale ends',full:1814400,left:1212331,circle:'three weeks'},call:{name:'Call starts',full:600,left:12,circle:'ten minutes'}};
    const settings={show:'both',ring:'empty'};let paused=false,warned=false;
    const ends={};const restart=()=>{warned=false;for(const id in cycles)ends[id]=Date.now()+cycles[id].left*1000;};restart();
    root.innerHTML=frame({title:'How long is left?',lead:'Hide the digits or the ring. The third chip reaches zero after a few seconds.',
      controls:segments('show','Show',[['both','Ring and time'],['time','Time only'],['ring','Ring only']],'both')+segments('ring','Ring direction',[['empty','Empties'],['fill','Fills up']],'empty'),
      body:`<div class="chip-stage">${Object.entries(cycles).map(([id,c])=>`<div class="count-chip" data-chip="${id}" role="timer" aria-label="${c.name}"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14"/><circle class="chip-progress" cx="18" cy="18" r="14" pathLength="100" stroke-dasharray="100 100" transform="rotate(-90 18 18)"/></svg><span><small>${c.name}</small><strong></strong></span></div>`).join('')}</div><p class="pattern-reading" data-reading></p><div class="detail-actions"><button type="button" class="demo-action" data-chip-pause>${icon('pause')}Pause</button><button type="button" class="demo-action" data-chip-restart>Start again</button></div>`,
      foot:'A full circle stands for one day, three weeks, and ten minutes. Invented events.'});
    const format=s=>{const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),p=n=>String(n).padStart(2,'0');return d?`${d} d ${h} h`:h?`${h} h ${p(m)} min`:`${m}:${p(s%60)}`;};
    function tick(){
      for(const [id,c] of Object.entries(cycles)){
        const left=Math.max(0,Math.ceil((ends[id]-Date.now())/1000)),chip=root.querySelector(`[data-chip="${id}"]`),part=left/c.full*100;
        chip.querySelector('strong').textContent=left?format(left):'Now';chip.classList.toggle('finished',!left);
        chip.querySelector('.chip-progress').setAttribute('stroke-dasharray',`${settings.ring==='empty'?part:100-part} 100`);
        if(!left&&id==='call'&&!warned){warned=true;announce('The call starts now.');}
      }
    }
    root.querySelector('[data-chip-restart]').addEventListener('click',()=>{restart();if(paused)root.querySelector('[data-chip-pause]').click();tick();});
    let pausedAt=0;
    root.querySelector('[data-chip-pause]').addEventListener('click',event=>{
      paused=!paused;if(paused)pausedAt=Date.now();else{for(const id in ends)ends[id]+=Date.now()-pausedAt;}
      event.currentTarget.innerHTML=icon(paused?'play':'pause')+(paused?'Continue':'Pause');
    });
    bind(root,settings,()=>{
      root.querySelector('.chip-stage').dataset.show=settings.show;tick();
      root.querySelector('[data-reading]').textContent={both:'The ring gives a feeling, the digits give a plan.',time:'Exact and compact. Proportion is lost: is 10 hours a lot or a little here?',ring:'Three rings, three different scales. Without digits you cannot tell a day from three weeks.'}[settings.show];
    });
    const timer=setInterval(()=>{if(!root.isConnected||!root.querySelector('.chip-stage')){clearInterval(timer);return;}if(!paused)tick();},500);
  };

  demos['overlapping-portraits']=root=>{
    const settings={size:7,overlap:28,shape:'round',lead:'first'};let all=false;const limit=5;
    root.innerHTML=frame({title:'When do faces become a team?',lead:'Slide the overlap from separate portraits to a tight stack.',
      controls:range('overlap','Overlap',-20,70,28,'%')+range('size','People',2,12,7)+segments('shape','Shape',[['round','Circles'],['card','Cards']],'round')+segments('lead','On top',[['first','First person'],['last','Last person']],'first'),
      body:'<div class="portrait-stage"><p class="portrait-name"></p><div class="portrait-row"></div><button type="button" class="demo-action" data-people aria-expanded="false" aria-controls="portrait-list"></button><ul id="portrait-list" class="portrait-list" hidden></ul></div><p class="pattern-reading" data-reading></p>',
      foot:'Original illustrations of invented people.'});
    const button=root.querySelector('[data-people]'),list=root.querySelector('#portrait-list');
    button.addEventListener('click',()=>{all=!all;show();});
    function show(){
      const {size,overlap}=settings,visible=size>limit?limit-1:size,people=Array.from({length:size},(_,i)=>portrait(i)),row=root.querySelector('.portrait-row');
      row.dataset.shape=settings.shape;row.style.setProperty('--overlap',overlap/100);
      row.innerHTML=people.slice(0,visible).map((p,i)=>`<span style="z-index:${settings.lead==='first'?size-i:i+1}">${p.svg}</span>`).join('')+(size>visible?`<span class="portrait-more" style="z-index:${settings.lead==='first'?0:size+1}">+${size-visible}</span>`:'');
      row.setAttribute('role','img');row.setAttribute('aria-label','Team Harbour: '+people.slice(0,visible).map(p=>p.name).join(', ')+(size>visible?` and ${size-visible} others`:''));
      root.querySelector('.portrait-name').textContent=`Team Harbour · ${size} people`;
      button.setAttribute('aria-expanded',String(all));button.textContent=all?'Hide names':'Show everyone';
      list.hidden=!all;list.innerHTML=people.map(p=>`<li>${p.svg}${p.name}</li>`).join('');
      root.querySelector('[data-reading]').textContent=overlap<=0?'Side by side: these look like separate people you could pick from.':overlap<=40?'The edges touch and the faces stay clear: one group, still recognisable.':'Compact, but faces are covered. It now says “many” more than “who”.';
    }
    bind(root,settings,show);
  };

  demos.breadcrumbs=(root,{icon})=>{
    const trail=['Library','Field guides','Coast','Birds','Waders','Oystercatcher'];
    const settings={sep:'chevron',mode:'full'};let opened=false;
    const marks={chevron:icon('chevron-right'),slash:'/',arrow:'→'};
    root.innerHTML=frame({title:'You are here.',lead:'Click a level to move up, then collapse the middle of the path.',
      controls:segments('mode','Path',[['full','Full'],['collapsed','Collapse middle'],['parent','Parent only']],'full')+segments('sep','Separator',[['chevron','Chevron'],['slash','Slash'],['arrow','Arrow']],'chevron'),
      body:'<div class="crumb-page"><nav aria-label="Example breadcrumb"><ol class="crumb-trail"></ol></nav><h3 class="crumb-title" tabindex="-1"></h3><p class="crumb-text"></p><button type="button" class="demo-action" data-crumb-reset>Go to the deepest page</button></div><p class="pattern-reading" data-reading></p>',
      foot:'The trail shows location in the hierarchy, not the pages you have visited.'});
    let depth=trail.length-1;
    function show(){
      const path=trail.slice(0,depth+1),list=root.querySelector('.crumb-trail');
      let items=path.map((name,i)=>({name,i}));
      if(settings.mode==='parent'&&items.length>1)items=[{...items.at(-2),back:true}];
      else if(settings.mode==='collapsed'&&!opened&&items.length>3)items=[items[0],{gap:true,count:items.length-3},...items.slice(-2)];
      list.innerHTML=items.map((item,n)=>`<li>${n?`<span class="crumb-sep" aria-hidden="true">${marks[settings.sep]}</span>`:''}${item.gap?`<button type="button" data-crumb-open aria-label="Show ${item.count} hidden levels">…</button>`:item.i===depth?`<span aria-current="page">${item.name}</span>`:`<button type="button" data-level="${item.i}">${item.back?'‹ ':''}${item.name}</button>`}</li>`).join('');
      root.querySelector('.crumb-title').textContent=trail[depth];
      root.querySelector('.crumb-text').textContent=depth===trail.length-1?'A page six levels down. Someone arriving from a search needs to know where they landed.':depth?`An overview of everything under ${trail[depth]}.`:'The top level. There is nowhere further up, so the trail is only the page itself.';
      root.querySelector('[data-crumb-reset]').disabled=depth===trail.length-1;
      list.querySelectorAll('[data-level]').forEach(b=>b.addEventListener('click',()=>{depth=Number(b.dataset.level);opened=false;show();root.querySelector('.crumb-title').focus({preventScroll:true});}));
      list.querySelector('[data-crumb-open]')?.addEventListener('click',()=>{opened=true;show();list.querySelector('[data-level="1"]').focus();});
      root.querySelector('[data-reading]').textContent=settings.sep==='arrow'&&settings.mode!=='parent'?'Arrows work, but they can also mean “leads to” or “gives you”. Chevrons and slashes are less ambiguous.':{full:'Every level is one click away, but a long path needs room.',collapsed:'The first level and the direct parent stay visible. The dots open the rest.',parent:'A good fit for phones: one step up, with a clear name.'}[settings.mode];
    }
    root.querySelector('[data-crumb-reset]').addEventListener('click',()=>{depth=trail.length-1;opened=false;show();root.querySelector('.crumb-title').focus({preventScroll:true});});
    bind(root,settings,()=>{opened=false;show();});
  };

  const box=(x,y,w,h,fill='#fff',r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const words=(x,y,text,size=11,fill='#53617d')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}">${text}</text>`;
  const sketches={
    'icon-recipe':'<g fill="#3438a7"><circle cx="70" cy="56" r="21"/><rect x="118" y="36" width="40" height="40" rx="9"/></g><path d="M262 34L284 76H240Z" fill="#b9520b"/>'+words(99,60,'or')+words(188,63,'→',22)+words(54,104,'This')+words(124,104,'That')+words(245,104,'Result'),
    'faded-text-preview':'<defs><linearGradient id="sketch-fade" x2="0" y2="1"><stop offset=".3" stop-color="#7f89a6"/><stop offset="1" stop-color="#7f89a6" stop-opacity="0"/></linearGradient></defs><g fill="url(#sketch-fade)"><path d="M50 18H280V26H50ZM50 36H262V44H50ZM50 54H276V62H50ZM50 72H240V80H50Z"/></g>'+box(116,92,98,26,'#fff',13)+words(139,109,'Read more',11,'#3438a7'),
    'countdown-chips':[[30,'Reset','10:45',70],[178,'Ends','14 d',40]].map(([x,a,b,p])=>box(x,38,124,54,'#fff',27)+`<circle cx="${x+29}" cy="65" r="15" fill="none" stroke="#dfe2ee" stroke-width="5"/><circle cx="${x+29}" cy="65" r="15" fill="none" stroke="#3438a7" stroke-width="5" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 ${x+29} 65)"/>`+words(x+56,60,a,10)+words(x+56,77,b,15,'#232638')).join(''),
    breadcrumbs:words(28,58,'Library',13,'#3438a7')+words(86,58,'›',14)+words(104,58,'Coast',13,'#3438a7')+words(152,58,'›',14)+words(170,58,'Birds',13,'#3438a7')+words(212,58,'›',14)+words(230,58,'This page',13,'#232638')+box(28,76,190,9,'#d3d8e6')+box(28,93,140,9,'#d3d8e6'),
    'layout-types':[[40,14,118,102,'#3438a7'],[166,14,58,48,'#9a9de0'],[232,14,58,48,'#f3a45c'],[166,70,124,46,'#c9ccf3']].map(a=>box(...a,6)).join(''),
    'comic-page-layouts':'<g fill="#fff" stroke="#232638" stroke-width="2.5"><path d="M96 10H172L160 56H96Z"/><path d="M180 10H234V56H168Z"/><path d="M96 64H138V120H96ZM146 64H234V88H146ZM146 96H234V120H146Z"/></g>',
    'panel-transitions':'<g fill="#fff" stroke="#232638" stroke-width="2.5"><path d="M50 24H146V108H50ZM184 24H280V108H184Z"/></g><circle cx="82" cy="50" r="12" fill="#f3a45c"/><circle cx="232" cy="92" r="12" fill="#f3a45c"/>'+words(160,73,'?',18,'#3438a7'),
    'comic-lettering':'<path d="M34 24H138Q150 24 150 36V66Q150 78 138 78H76L58 98L60 78H34Q24 78 24 66V36Q24 24 34 24Z" fill="#fff" stroke="#232638" stroke-width="2.5"/><path d="M196 44L212 22L228 38L250 14L262 38L292 26L284 52L308 66L284 78L290 104L262 92L246 114L230 92L206 104L210 80L186 72Z" fill="#ffd98a" stroke="#232638" stroke-width="2.5"/>'+words(48,56,'Quiet, now.',14,'#232638')+`<text x="216" y="72" font-size="22" font-weight="800" fill="#b9520b">POP!</text>`
  };
  function preview(article){
    if(article.slug==='overlapping-portraits')return `<div class="portrait-row preview" data-shape="round" style="--overlap:.28" aria-hidden="true">${[0,1,2,3].map(i=>`<span style="z-index:${9-i}">${portrait(i).svg}</span>`).join('')}</div>`;
    if(article.slug==='icon-library')return `<div class="icon-preview" aria-hidden="true">${['lucide','phosphor','heroicons','material'].flatMap(id=>[0,3,6].map(i=>{const [attrs,body]=window.DesignpediaIconSets.sets[id][i];return `<svg ${attrs}>${body}</svg>`;})).join('')}</div>`;
    return `<svg class="technique-preview" viewBox="0 0 330 130" aria-hidden="true">${sketches[article.slug]}</svg>`;
  }
  return {demos,frame,segments,range,bind,preview,portrait,sketches,people:portraits.map(p=>p[0]),mount(root,context){demos[context.article.slug](root,context);}};
})();
