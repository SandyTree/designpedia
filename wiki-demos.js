/* Demonstrations for the entries in wiki-patterns-content.js. They register on the shared pattern demo object. The Salt Road and its people are invented; all artwork is original. */
(() => {
  const {demos,frame,segments,range,bind,portrait,people}=window.DesignpediaPatternDemos;
  const face=(index,x,y,r)=>`<g clip-path="url(#face-clip)">${portrait(index).svg.replace('<svg ',`<svg x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" `)}</g>`;
  const clip='<clipPath id="face-clip" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath>';
  const reading='<p class="pattern-reading" data-reading aria-live="polite"></p>';
  const say=(root,html)=>{root.querySelector('[data-reading]').innerHTML=html;};
  /* Keep the chosen part in view when a wide demo scrolls on a small screen. fraction: 0 left edge, 1 right edge. */
  const reveal=(root,fraction)=>{const box=root.querySelector('.wide-scroll');if(box.scrollWidth>box.clientWidth)box.scrollLeft=box.scrollWidth*fraction-box.clientWidth/2;};
  const plural=(n,one,many)=>n+' '+(n===1?one:many);
  const joinNames=list=>list.length<2?list.join(''):list.slice(0,-1).join(', ')+' and '+list.at(-1);

  /* ---------- Relationship chart ---------- */
  const kin={ /* id is the portrait index */
    0:[300,58],1:[420,58],6:[60,206],3:[180,206],5:[360,206],4:[540,206],10:[660,206],7:[60,354],8:[180,354],2:[360,354],9:[540,354],11:[660,354]};
  const parents={3:[0,1],4:[0,1],5:[0,1],7:[3,6],8:[3,6],9:[4,10],11:[4,10]};
  const ties=[ /* path, kind, the people it needs, optional label */
    ['M330 58H390','married',[0,1]],['M90 206H150','married',[6,3]],['M570 206H630','married',[4,10]],
    ['M360 58V132H180V176','recorded',[0,1,3]],['M360 58V132H540V176','recorded',[0,1,4]],['M360 58V176','adopted',[0,1,5]],
    ['M120 206V280H60V324','recorded',[3,6,7]],['M120 206V280H180V324','disputed',[3,6,8]],
    ['M600 206V280H540V324','recorded',[4,10,9]],['M600 206V280H660V324','recorded',[4,10,11]],
    ['M360 274V324','ward',[5,2],'ward']];
  const kinds={recorded:'Recorded',disputed:'Disputed',adopted:'Adopted',married:'Married',ward:'Household tie, not descent'};
  const up=id=>(parents[id]||[]).flatMap(p=>[p,...up(p)]);
  const down=id=>Object.keys(parents).map(Number).filter(c=>parents[c].includes(id)).flatMap(c=>[c,...down(c)]);
  demos['relationship-chart']=root=>{
    const settings={trace:'up',lines:'kinds'};let pinned=9,shown=9;
    root.innerHTML=frame({title:'Follow one person through the family.',lead:'Point at someone to trace their line, or press to keep it. Then flatten the line styles and see what disappears.',className:'kin-demo',
      controls:segments('trace','Trace',[['up','Ancestors'],['down','Descendants'],['off','Nothing']],'up')+segments('lines','Lines',[['kinds','Say how they know'],['same','All the same']],'kinds'),
      body:`<div class="wide-scroll" tabindex="0" role="group" aria-label="Family chart, scrolls sideways on small screens"><div class="kin-stage"><svg viewBox="0 0 720 430" aria-hidden="true">${ties.map(([d,kind,,label],i)=>`<g class="kin-tie" data-tie="${i}" data-kind="${kind}"><path d="${d}"/>${kind==='married'?`<path class="kin-heart" d="M0 5C-9 -2 -5 -8 0 -3C5 -8 9 -2 0 5Z" transform="translate(${(Number(d.match(/M(\d+)/)[1])+30)} 58) translate(0 ${Number(d.split(' ')[1].split('H')[0])-58})"/>`:''}${label?`<text x="372" y="302">${label}</text>`:''}</g>`).join('')}</svg>${Object.entries(kin).map(([id,[x,y]])=>`<button type="button" class="kin-person" data-person="${id}" style="left:${x/7.2}%;top:${y/4.3}%"><span>${portrait(id).svg}</span>${people[id]}</button>`).join('')}</div></div><ul class="line-key" aria-label="Line styles">${Object.entries(kinds).map(([kind,label])=>`<li><svg viewBox="0 0 34 10" aria-hidden="true"><g class="kin-tie" data-kind="${kind}"><path d="M1 5H33"/></g></svg>${label}</li>`).join('')}</ul>${reading}<details class="text-version"><summary>The same family in words</summary><ul><li>Ada and Bo are married. Their children are Dalia and Eun, and they adopted Farah.</li><li>Dalia and Gus are married. Hana is their daughter. Sources disagree about whether Ivo is their son.</li><li>Eun and Kai are married. Their children are June and Lea.</li><li>Chidi grew up in Farah’s household as her ward.</li></ul></details>`,
      foot:'Hover only previews. Pressing keeps the trace, so it works with touch and keyboard. Invented family.'});
    const demo=root.querySelector('.kin-demo');
    function draw(){
      const id=shown,set=settings.trace==='off'?null:new Set([id,...(settings.trace==='up'?up(id):down(id))]);
      demo.dataset.lines=settings.lines;
      root.querySelectorAll('[data-person]').forEach(el=>{const n=Number(el.dataset.person);el.classList.toggle('dim',!!set&&!set.has(n));el.classList.toggle('chosen',!!set&&n===id);el.setAttribute('aria-pressed',String(!!set&&n===pinned));});
      root.querySelectorAll('[data-tie]').forEach(el=>{const [,kind,who]=ties[el.dataset.tie];const needed=kind==='married'||settings.trace==='up'?who:[who.at(-1),...who.slice(0,-1).filter(p=>set?.has(p))];
        el.classList.toggle('dim',!!set&&(kind==='ward'||needed.length<2||!needed.every(p=>set.has(p))));});
      if(!set)return say(root,'Every line at once. Where would you start if you wanted to know how June and Hana are related?');
      const others=[...set].filter(n=>n!==id).map(n=>people[n]);
      const extra=id===8?' The dotted step is disputed, and the chart says so.':id===5?' The pink dashes mark an adoption.':id===2?' Chidi is a ward, so there is no line of descent to follow.':'';
      say(root,settings.lines==='same'&&[2,5,8].includes(id)?`With one line style, ${people[id]} looks like any other child. The chart now claims more than it knows.`:`<strong>${people[id]}</strong>: ${others.length?(settings.trace==='up'?'descends from ':'followed by ')+joinNames(others)+'.':settings.trace==='up'?'no ancestors in this chart.':'no descendants in this chart.'}${settings.trace==='up'||id===2?extra:''}`);
    }
    root.querySelectorAll('[data-person]').forEach(el=>{
      const id=Number(el.dataset.person);
      el.addEventListener('click',()=>{pinned=shown=id;draw();});
      el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){shown=id;draw();}});
      el.addEventListener('pointerleave',()=>{shown=pinned;draw();});
      el.addEventListener('focus',()=>{shown=id;draw();});el.addEventListener('blur',()=>{shown=pinned;draw();});
    });
    bind(root,settings,draw);reveal(root,kin[pinned][0]/720);
  };

  /* ---------- Provenance chain ---------- */
  const holders=[[0,70,120],[1,220,120],[2,370,120],[3,540,60],[4,540,200]];
  const moves=[
    {text:'Ada makes a brass compass.',main:0,needle:0},
    {d:'M100 120H186',kind:'given',label:'given',at:[143,110],text:'Ada gives the compass to Bo.',main:1,needle:1},
    {d:'M250 120H336',kind:'taken',label:'stolen',at:[293,110],text:'Chidi steals it from Bo.',main:2,needle:2},
    {d:'M400 120H440V60H506',kind:'given',label:'needle sold',at:[472,50],text:'Chidi takes it apart and sells the needle to Dalia.',main:2,needle:3},
    {d:'M400 120H440V200H506',kind:'lent',label:'case lent',at:[472,190],text:'He lends the empty case to Eun.',main:4,needle:3},
    {d:'M540 254V280H220V176',kind:'given',label:'case returned',at:[380,272],text:'Eun recognises the case and returns it to Bo.',main:1,needle:3},
    {d:'M570 60H664',kind:'lost',label:'lost at sea',at:[618,50],text:'Dalia loses the needle at sea. Its line ends without a holder.',main:1,needle:null}];
  demos['provenance-chain']=root=>{
    const settings={step:6,lines:'kinds'};
    root.innerHTML=frame({title:'Who has the compass now?',lead:'Step through the handovers. The compass is split in two, so watch both parts.',className:'prov-demo',
      controls:range('step','Handover',0,6,6)+segments('lines','Lines',[['kinds','Show how it moved'],['same','All the same']],'kinds'),
      body:`<div class="wide-scroll" tabindex="0" role="group" aria-label="Provenance diagram, scrolls sideways on small screens"><svg class="prov-stage" viewBox="0 0 720 300" role="img" aria-label="A compass passes from Ada to Bo to Chidi, then splits. The full story is listed below the diagram."><defs>${clip}<marker id="prov-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs>${moves.map((m,i)=>m.d?`<g class="prov-move" data-move="${i}" data-kind="${m.kind}"><path d="${m.d}" marker-end="url(#prov-arrow)"/><text x="${m.at[0]}" y="${m.at[1]}">${m.label}</text></g>`:'').join('')}${holders.map(([id,x,y],i)=>`<g class="prov-holder" data-holder="${i}"><circle cx="${x}" cy="${y}" r="32"/>${face(id,x,y,26)}<text x="${x}" y="${y+46}">${people[id]}</text></g>`).join('')}<g class="prov-part" data-part="main"><circle r="12"/><circle r="6.5" fill="none" stroke="#fff" stroke-width="2"/></g><g class="prov-part" data-part="needle"><circle r="12"/><path d="M0 -8L3.5 0L0 8L-3.5 0Z" fill="#fff"/></g></svg></div><ul class="line-key"><li><i class="part-dot case"></i>Case: <strong data-now="main"></strong></li><li><i class="part-dot needle"></i>Needle: <strong data-now="needle"></strong></li></ul>${reading}<details class="text-version"><summary>The full record in words</summary><ol>${moves.map(m=>`<li>${m.text}</li>`).join('')}</ol></details>`,
      foot:'A return loops back to the earlier portrait instead of adding a second Bo. Invented object.'});
    bind(root,settings,()=>{
      const now=moves[settings.step];root.querySelector('.prov-demo').dataset.lines=settings.lines;
      root.querySelectorAll('[data-move]').forEach(el=>{el.classList.toggle('future',Number(el.dataset.move)>settings.step);el.classList.toggle('latest',Number(el.dataset.move)===settings.step);});
      root.querySelectorAll('[data-holder]').forEach(el=>{const i=Number(el.dataset.holder);el.classList.toggle('future',!moves.slice(0,settings.step+1).some(m=>m.main===i||m.needle===i));el.classList.toggle('current',now.main===i||now.needle===i);});
      for(const [part,dx] of [['main',-20],['needle',20]]){const at=now[part]===null?[686,60]:holders[now[part]].slice(1);root.querySelector(`[data-part="${part}"]`).style.transform=`translate(${at[0]+(now[part]===null?0:dx)}px,${at[1]-(now[part]===null?0:26)}px)`;root.querySelector(`[data-now="${part}"]`).textContent=now[part]===null?'unknown, lost at sea':people[holders[now[part]][0]];}
      if(settings.step)reveal(root,(now.needle===null?640:now.main===moves[settings.step-1].main?540:holders[now.main][1])/720);
      say(root,settings.lines==='same'?`${now.text} The label is now the only sign of whether an exchange was fair.`:now.text);
    });
  };

  /* ---------- Interactive map ---------- */
  const land=['M70 150C90 90 170 70 230 95S330 150 310 215 250 320 180 325 60 280 55 225 58 180 70 150Z','M400 70C440 40 520 45 560 75S590 140 540 160 440 165 405 140 378 90 400 70Z','M480 270C530 235 640 230 700 265S745 360 690 400 560 425 505 390 440 305 480 270Z','M322 366C340 340 400 342 414 370S388 420 355 414 306 392 322 366Z','M684 92C712 70 756 84 758 116S722 156 698 144 662 108 684 92Z'];
  const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0H2V8H-2Z" fill="#7a5138"/><path d="M0 -20L10 1H-10Z" fill="#3f7d64"/></g>`;
  const hut=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M-7 -6H7V6H-7Z" fill="#fff6e4"/><path d="M-10 -5L0 -15L10 -5Z" fill="${c}"/><path d="M-2 0H2V6H-2Z" fill="#5b4a3f"/></g>`;
  const landmarks={
    light:'<path d="M-7 14L-4 -14H4L7 14Z" fill="#fff"/><path d="M-6 6H6L5.3 0H-5.3ZM-4.700 -6H4.700L4.200 -11H-4.200Z" fill="#c4473a"/><rect x="-5" y="-21" width="10" height="7" fill="#ffd46b"/><path d="M-7 -21L0 -28L7 -21Z" fill="#232638"/><path class="map-beam" d="M5 -18L44 -28V-8Z" fill="#ffd46b" opacity=".55"/>',
    market:'<path d="M-20 -2H-2V12H-20Z" fill="#fff6e4"/><path d="M-23 -2L-11 -13L1 -2Z" fill="#c4473a"/><path d="M2 2H19V13H2Z" fill="#fff6e4"/><path d="M-1 2L10.500 -9L22 2Z" fill="#3438a7"/><path d="M-11 -13V-20L-4 -17Z" fill="#ffd46b"/>',
    grove:[[-16,2,.9],[-4,-6,1.1],[10,-1,1],[2,10,.8],[19,9,.8]].map(a=>tree(...a)).join(''),
    wreck:'<path d="M-24 2L20 -6L13 12H-14Z" fill="#7a5138"/><path d="M-5 -2L-14 -30M6 -4L3 -22" stroke="#5b3d2b" stroke-width="3"/><path d="M-13 -28L6 -20L-8 -9Z" fill="#f4ecd9"/><path d="M-30 12Q-22 6 -14 12T2 12T18 12T30 12" fill="none" stroke="#fff" stroke-width="2.500"/>',
    stairs:'<path d="M-18 14H18V6H10V-1H3V-8H-4V14Z" fill="#cfc6e6"/><path d="M-17 -6A13 13 0 0 1 9 -6Z" fill="#6c5fb0"/><path d="M-5 -12L8 -25" stroke="#232638" stroke-width="4"/><path d="M-17 -6H9V-3H-17Z" fill="#232638"/>',
    village:hut(-12,4,'#b9520b')+hut(8,-3,'#3438a7')+hut(14,12,'#c4473a'),
    door:'<path d="M-12 14V-8A12 12 0 0 1 12 -8V14Z" fill="#4e6fb8"/><path d="M-7 14V-7A7 7 0 0 1 7 -7V14Z" fill="#bfe6f2"/><path d="M-4 -6L4 6M-5 3L1 11" stroke="#fff" stroke-width="2"/>',
    beacon:'<path d="M-14 13L0 -4L14 13Z" fill="#8c8499"/><path d="M0 -26C8 -16 9 -10 5 -5H-5C-9 -10 -7 -15 0 -26Z" fill="#f38b31"/><path d="M0 -17C4 -11 4 -8 2 -5H-2C-4 -8 -3 -12 0 -17Z" fill="#ffe08a"/>'};
  const places=[
    ['light','Lanternhead',108,200,true,'The story starts here, on the night the lamp turns blue.'],
    ['market','Saltmarket',205,262,true,'Everything is for sale, including directions.'],
    ['grove','Whispering Grove',232,150,true,'The trees repeat the last thing you said.'],
    ['wreck','The Marguerite',364,380,true,'A ship that ran aground under a clear sky.'],
    ['stairs','Star Stair',478,108,true,'An observatory with one more step each morning.'],
    ['village','Upper Fen',560,312,false,'Mentioned in two chapters. Nobody has written its page yet.'],
    ['door','The Glass Door',658,344,true,'It opens for people who knock from the inside.'],
    ['beacon','Far Beacon',718,116,false,'Seen on the last page. Its page is still empty.']].map(([id,name,x,y,written,text],i)=>({id,name,x,y,written,text,chapter:i+1}));
  const legs=['M108 214Q130 262 190 266','M218 250Q262 210 240 168','M250 160Q320 230 356 356','M378 360Q440 270 470 130','M486 126Q500 230 548 300','M578 318Q620 306 644 336','M664 324Q700 240 716 138'];
  demos['interactive-map']=root=>{
    const settings={view:'story',zoom:'far',chapter:4};let chosen=3;
    root.innerHTML=frame({title:'A map that keeps the story’s secrets.',lead:'Move through the chapters and the fog lifts. Go closer for detail, or ask the map what is still unwritten.',className:'map-demo',
      controls:segments('view','Show',[['story','Story so far'],['all','Every place'],['missing','What is missing']],'story')+segments('zoom','Distance',[['far','Whole map'],['near','Up close']],'far')+range('chapter','Read up to chapter',1,8,4),
      body:`<div class="map-layout"><div class="map-window"><svg viewBox="0 0 800 460" role="img" aria-label="Illustrated map of five islands. The places are listed as buttons after the map."><defs><filter id="map-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter><mask id="map-fog-mask"><rect x="-200" y="-200" width="1200" height="860" fill="#fff"/><g filter="url(#map-soft)">${places.map(p=>`<circle class="map-clear" data-clear="${p.chapter}" cx="${p.x}" cy="${p.y}" r="84"/>`).join('')}${legs.map((d,i)=>`<path class="map-clear" data-clear="${i+2}" d="${d}" fill="none" stroke="#000" stroke-width="70" stroke-linecap="round"/>`).join('')}</g></mask><pattern id="map-waves" width="64" height="38" patternUnits="userSpaceOnUse"><path d="M6 12Q11 7 16 12T26 12M38 30Q43 25 48 30T58 30" fill="none" stroke="#7fb4c9" stroke-width="1.600" stroke-linecap="round"/></pattern><pattern id="map-mist" width="90" height="46" patternUnits="userSpaceOnUse"><path d="M4 18Q14 6 26 16Q38 8 46 20M48 40Q58 28 70 38Q80 31 88 40" fill="none" stroke="#c3c8da" stroke-width="2" stroke-linecap="round"/></pattern></defs><g class="map-camera"><rect x="-200" y="-200" width="1200" height="860" fill="#a9d3df"/><rect x="-200" y="-200" width="1200" height="860" fill="url(#map-waves)"/>${land.map(d=>`<path d="${d}" fill="none" stroke="#c4e4ea" stroke-width="30" stroke-linejoin="round"/>`).join('')}${land.map(d=>`<path d="${d}" fill="#f0dfb4" stroke="#b3935a" stroke-width="2"/>`).join('')}<g fill="#cfd9a0"><path d="M95 150C130 110 200 100 240 122S285 190 262 200 120 215 95 150Z"/><path d="M430 85C460 65 520 70 540 90S500 125 460 122 415 105 430 85Z"/><path d="M520 285C570 262 640 265 672 290S640 330 590 330 490 310 520 285Z"/></g><g class="map-close"><path d="M128 176L144 150L160 176ZM150 178L168 144L186 178Z" fill="#b8a07a"/><path d="M144 150L149 158H139ZM168 144L174 155H162Z" fill="#fff"/><path d="M96 262Q120 250 140 268T172 292" fill="none" stroke="#6fb0c4" stroke-width="4"/>${tree(520,84,.6)+tree(534,92,.6)+tree(612,392,.7)+tree(628,386,.7)+tree(600,280,.6)+tree(700,130,.5)+tree(268,232,.6)+tree(282,222,.6)}<g fill="none" stroke="#4d6f86" stroke-width="2"><path d="M330 300q6 -6 12 0q6 -6 12 0M352 288q5 -5 10 0q5 -5 10 0"/></g></g>${legs.map((d,i)=>`<path class="map-leg" data-leg="${i+2}" d="${d}" pathLength="1"/>`).join('')}<rect class="map-fog" x="-200" y="-200" width="1200" height="860" fill="#e6e9f3" mask="url(#map-fog-mask)"/><rect class="map-fog" x="-200" y="-200" width="1200" height="860" fill="url(#map-mist)" mask="url(#map-fog-mask)"/>${places.map((p,i)=>`<g class="map-place ${p.written?'':'unwritten'}" data-place="${i}" transform="translate(${p.x} ${p.y})"><circle class="map-halo" r="34"/><g class="map-art">${landmarks[p.id]}</g><text y="34">${p.name}</text></g>`).join('')}</g></svg></div><div class="map-side"><p class="eyebrow" data-map-eyebrow></p><h3 data-map-name></h3><p data-map-text></p><p class="map-status" data-map-status></p></div></div><div class="map-places" role="group" aria-label="Places on the map">${places.map((p,i)=>`<button type="button" data-visit="${i}">${p.name}</button>`).join('')}<span data-ahead></span></div>${reading}`,
      foot:'Landmarks and place names open the same card. Original map of an invented story.'});
    const demo=root.querySelector('.map-demo'),camera=root.querySelector('.map-camera'),slider=root.querySelector('[data-range="chapter"]');
    const visible=p=>settings.view!=='story'||p.chapter<=settings.chapter;
    function draw(){
      demo.dataset.view=settings.view;demo.dataset.zoom=settings.zoom;slider.disabled=settings.view!=='story';
      const p=places[chosen],k=settings.zoom==='near'?2.1:1;
      const cx=Math.min(800-400/k,Math.max(400/k,p.x)),cy=Math.min(460-230/k,Math.max(230/k,p.y));
      camera.style.transform=`translate(${400-cx*k}px,${230-cy*k}px) scale(${k})`;
      root.querySelectorAll('[data-clear]').forEach(el=>el.classList.toggle('open',Number(el.dataset.clear)<=settings.chapter));
      root.querySelectorAll('[data-leg]').forEach(el=>el.classList.toggle('travelled',settings.view==='story'&&Number(el.dataset.leg)<=settings.chapter));
      root.querySelectorAll('[data-place]').forEach(el=>{const i=Number(el.dataset.place);el.classList.toggle('hidden-place',!visible(places[i]));el.classList.toggle('chosen',i===chosen);});
      root.querySelectorAll('[data-visit]').forEach(el=>{const i=Number(el.dataset.visit);el.hidden=!visible(places[i])||(settings.view==='missing'&&places[i].written);el.setAttribute('aria-pressed',String(i===chosen));});
      const ahead=places.filter(q=>!visible(q)).length;root.querySelector('[data-ahead]').textContent=ahead?`${ahead} still in the fog`:'';
      root.querySelector('[data-map-eyebrow]').textContent='First seen in chapter '+p.chapter;root.querySelector('[data-map-name]').textContent=p.name;root.querySelector('[data-map-text]').textContent=p.text;
      const status=root.querySelector('[data-map-status]');status.textContent=p.written?'Has a page':'No page yet';status.classList.toggle('unwritten',!p.written);
      say(root,settings.view==='missing'?'The same map is now a to-do list. Dashed outlines mark the two places without a page.':settings.view==='all'?'Useful for reference, but a new reader has just learned where the story ends.':settings.zoom==='near'?'Closer in, the map adds mountains, a river and trees. It shows new information instead of the same picture enlarged.':ahead?'The route and the clearing in the fog show how far the reader has come, without naming what lies ahead.':'The whole journey is visible. Nothing is left to spoil.');
    }
    const choose=i=>{chosen=i;draw();};
    root.querySelectorAll('[data-visit]').forEach(el=>el.addEventListener('click',()=>choose(Number(el.dataset.visit))));
    root.querySelectorAll('[data-place]').forEach(el=>el.addEventListener('click',()=>{if(visible(places[el.dataset.place]))choose(Number(el.dataset.place));}));
    bind(root,settings,changed=>{
      if(changed==='chapter'||(changed==='view'&&settings.view==='story'))chosen=settings.chapter-1;
      if(changed==='view'&&settings.view==='missing')chosen=places.findIndex(p=>!p.written);
      draw();
    });
  };

  /* ---------- Appearances grid ---------- */
  const cast=[[0,'AAAAAAAAMAAAAA.AAAAFAAAA'],[1,'.AAM..AAAA.MAAA..AFA.MA.'],[3,'....F..AAAAAAMAAAA.AAAAA'],[2,'..A.....M...AA.F..A....A']];
  const marks={A:['yes','appears'],F:['flash','appears in a flashback'],M:['mention','is mentioned'],'.':['none','does not appear']};
  demos['appearances-grid']=root=>{
    const settings={who:'one',code:'pattern'};let at=[0,8];
    root.innerHTML=frame({title:'Where does someone turn up?',lead:'Choose any cell, or use the arrow keys. Compare one character with the whole cast.',className:'appear-demo',
      controls:segments('who','Show',[['one','One character'],['all','The cast']],'one')+segments('code','Cells',[['pattern','Colour and pattern'],['colour','Colour only']],'pattern'),
      body:`<div class="wide-scroll"><div class="appear-stage"></div></div><ul class="line-key">${Object.values(marks).map(([c,label])=>`<li><i class="appear-cell ${c}" aria-hidden="true"></i>${label[0].toUpperCase()+label.slice(1)}</li>`).join('')}</ul>${reading}`,
      foot:'Volumes stay as gaps in the row, so the grid keeps the shape of the books. Invented series.'});
    const stage=root.querySelector('.appear-stage'),demo=root.querySelector('.appear-demo');
    const count=(row,key)=>[...cast[row][1]].filter(c=>c===key).length;
    function select(row,col,focus){
      at=[row,col];
      stage.querySelectorAll('[data-cell]').forEach(el=>{const on=el.dataset.cell===row+'-'+col;el.tabIndex=on?0:-1;el.setAttribute('aria-pressed',String(on));if(on&&focus)el.focus();});
      const [id,run]=cast[row];if(!focus)reveal(root,(col+4)/28);
      say(root,`<strong>${people[id]}, volume ${Math.floor(col/8)+1}, chapter ${col+1}</strong>: ${marks[run[col]][1]}. In total: ${plural(count(row,'A'),'appearance','appearances')}, ${count(row,'F')} in flashback, ${plural(count(row,'M'),'mention','mentions')}.${settings.code==='colour'?' Without patterns, these states depend on telling similar yellows apart.':''}`);
    }
    bind(root,settings,()=>{
      demo.dataset.code=settings.code;const rows=settings.who==='one'?[0]:cast.map((_,i)=>i);if(!rows.includes(at[0]))at[0]=0;
      stage.innerHTML=`<div class="appear-row head" aria-hidden="true"><span></span>${[1,2,3].map(v=>`<b>Volume ${v}</b>`).join('')}</div>`+rows.map(r=>`<div class="appear-row" role="group" aria-label="${people[cast[r][0]]}"><span class="appear-name"><i>${portrait(cast[r][0]).svg}</i>${people[cast[r][0]]}</span>${[0,1,2].map(v=>`<div>${[...cast[r][1].slice(v*8,v*8+8)].map((c,i)=>{const n=v*8+i;return `<button type="button" class="appear-cell ${marks[c][0]}" data-cell="${r}-${n}" aria-label="Chapter ${n+1}: ${marks[c][1]}">${n+1}</button>`;}).join('')}</div>`).join('')}</div>`).join('');
      stage.querySelectorAll('[data-cell]').forEach(el=>{
        const [r,c]=el.dataset.cell.split('-').map(Number);
        el.addEventListener('click',()=>select(r,c));
        el.addEventListener('keydown',e=>{const step={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[e.key];if(!step)return;e.preventDefault();select(Math.min(rows.length-1,Math.max(0,r+step[0])),Math.min(23,Math.max(0,c+step[1])),true);});
      });
      select(...at);
    });
  };

  /* ---------- Coverage bar ---------- */
  const pages=[22,30,26,34,28,24,36,30,26,24],book=pages.reduce((a,b)=>a+b,0);
  const starts=pages.map((_,i)=>pages.slice(0,i).reduce((a,b)=>a+b,0));
  /* [first page, last page, start minute, end minute]; null pages are new material */
  const episodes=[[[1,22,0,8],[null,null,8,10],[23,52,10,24]],[[53,78,0,9],[113,126,9,13],[79,112,13,24]],[[127,140,0,6],[null,null,6,11],[141,164,11,24]],[[null,null,0,2],[201,230,2,16],[231,244,16,24]]];
  const tones=['#7d5a14','#b9622b','#a13c3c'];
  demos['coverage-bar']=root=>{
    const settings={episode:2,links:'on'};
    root.innerHTML=frame({title:'Which part of the book is this?',lead:'Pick an episode. The upper bar is the book, measured in pages. The lower bar is the episode, measured in minutes.',
      controls:segments('episode','Episode',[1,2,3,4].map(n=>[n,n]),2)+segments('links','Connections',[['on','Ribbons'],['off','Colour only']],'on'),
      body:`<div class="wide-scroll" tabindex="0" role="group" aria-label="Coverage diagram, scrolls sideways on small screens"><div class="coverage-stage"></div></div><ul class="line-key"><li><i class="cover-swatch now"></i>In this episode</li><li><i class="cover-swatch other"></i>In another episode</li><li><i class="cover-swatch none"></i>No match</li></ul>${reading}<details class="text-version"><summary>This episode as a table</summary><div class="coverage-table"></div></details>`,
      foot:'Each bar keeps its own unit. Widths are proportional within a bar, never between them. Invented adaptation.'});
    const X=p=>20+p/book*720,T=m=>20+m/24*720;
    const chapterOf=p=>starts.findLastIndex(s=>p>s)+1;
    bind(root,settings,()=>{
      const own=episodes[settings.episode-1],parts=own.filter(s=>s[0]),covered=parts.reduce((n,s)=>n+s[1]-s[0]+1,0),fresh=own.filter(s=>!s[0]).reduce((n,s)=>n+s[3]-s[2],0);
      const everywhere=episodes.flat().filter(s=>s[0]);let tone=0;const colored=own.map(s=>[...s,s[0]?tones[tone++]:null]);
      root.querySelector('.coverage-stage').innerHTML=`<svg viewBox="0 0 760 266" role="img" aria-label="Episode ${settings.episode} draws on ${covered} of ${book} pages. Details are in the table below."><defs><pattern id="cover-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#eceef5"/><rect width="3" height="8" fill="#b7bdd0"/></pattern><clipPath id="cover-book"><rect x="20" y="42" width="720" height="36" rx="6"/></clipPath><clipPath id="cover-film"><rect x="20" y="186" width="720" height="36" rx="6"/></clipPath></defs><text class="cover-title" x="20" y="16">The book · ${book} pages</text><text class="cover-title" x="20" y="256">Episode ${settings.episode} · 24 minutes</text><g clip-path="url(#cover-book)"><rect x="20" y="42" width="720" height="36" fill="url(#cover-hatch)"/>${everywhere.map(([a,b])=>`<rect x="${X(a-1)}" y="42" width="${X(b)-X(a-1)}" height="36" fill="#c3c9dd"/>`).join('')}${colored.filter(s=>s[0]).map(([a,b,,,c])=>`<rect x="${X(a-1)}" y="42" width="${X(b)-X(a-1)}" height="36" fill="${c}"/>`).join('')}${starts.slice(1).map(s=>`<path d="M${X(s)} 42V78" stroke="#fff" stroke-width="2"/>`).join('')}</g>${starts.map((s,i)=>`<text class="cover-number" x="${X(s+pages[i]/2)}" y="36" fill="#30364d">${i+1}</text>`).join('')}${settings.links==='on'?colored.filter(s=>s[0]).map(([a,b,m,n,c])=>`<path d="M${X(a-1)} 80C${X(a-1)} 132 ${T(m)} 132 ${T(m)} 184H${T(n)}C${T(n)} 132 ${X(b)} 132 ${X(b)} 80Z" fill="${c}" opacity=".24"/>`).join(''):''}<g clip-path="url(#cover-film)">${colored.map(([a,,m,n,c])=>`<rect x="${T(m)}" y="186" width="${T(n)-T(m)-1.5}" height="36" fill="${c||'url(#cover-hatch)'}"/>`).join('')}</g>${colored.map(([a,b,m,n])=>`<text class="cover-number" x="${T((m+n)/2)}" y="209" fill="${a?'#fff':'#30364d'}">${a?'Ch. '+chapterOf(a):n-m>3?'New':''}</text>`).join('')}</svg>`;
      root.querySelector('.coverage-table').innerHTML=`<table class="data-table"><thead><tr><th scope="col">Minutes</th><th scope="col">From the book</th></tr></thead><tbody>${own.map(([a,b,m,n])=>`<tr><td>${m} to ${n}</td><td>${a?`Chapter ${chapterOf(a)}, pages ${a} to ${b}`:'New material'}</td></tr>`).join('')}</tbody></table>`;
      const note={1:'The episode follows the book in order.',2:'The ribbons cross, because half of chapter 5 arrives before chapter 4.',3:'The hatched stretch was written for the screen.',4:'Chapter 7 is hatched in the book: no episode uses it.'}[settings.episode];
      say(root,`<strong>${covered} of ${book} pages, ${Math.round(covered/book*100)}% of the book.</strong> ${fresh?fresh+' minutes are new. ':''}${settings.links==='on'?note:'Without ribbons you have to match the colours by eye, and any change of order is easy to miss.'}`);
    });
  };

  /* ---------- Script swap ---------- */
  const cities=[['Tokyo','ja','東京','Tōkyō','Japanese'],['Seoul','ko','서울','Seoul','Korean'],['Cairo','ar','القاهرة','al-Qāhira','Arabic'],['Athens','el','Αθήνα','Athína','Greek'],['Kyiv','uk','Київ','Kyiv','Ukrainian'],['Beijing','zh','北京','Běijīng','Chinese']];
  demos['script-swap']=root=>{
    const settings={show:'swap'};const flipped=new Set([2]);
    root.innerHTML=frame({title:'One name, two ways to read it.',lead:'Press a name to switch between its own script and its romanization.',className:'script-demo',
      controls:segments('show','Show',[['swap','One at a time'],['both','Both together']],'swap')+'<button type="button" class="demo-action" data-flip-all>Romanize all</button>',
      body:`<div class="script-grid">${cities.map(([city,lang,script,latin,language],i)=>`<div class="script-card"><p>${city}<span>${language}</span></p><button type="button" data-flip="${i}"><span class="script-window"><span class="script-native" lang="${lang}" ${lang==='ar'?'dir="rtl"':''}>${script}</span><span class="script-latin" lang="${lang}-Latn">${latin}</span></span></button></div>`).join('')}</div>${reading}`,
      foot:'The cell keeps its size while the text changes, so nothing around it moves.'});
    const all=root.querySelector('[data-flip-all]');
    function draw(){
      const both=settings.show==='both';root.querySelector('.script-demo').dataset.show=settings.show;
      root.querySelectorAll('[data-flip]').forEach(el=>{const i=Number(el.dataset.flip),on=flipped.has(i);el.disabled=both;el.setAttribute('aria-pressed',String(on&&!both));el.querySelector('.script-native').setAttribute('aria-hidden',String(on&&!both));el.querySelector('.script-latin').setAttribute('aria-hidden',String(!on&&!both));el.setAttribute('aria-label',both?`${cities[i][2]}, ${cities[i][3]}`:`${on?cities[i][3]:cities[i][2]}. Show ${on?'original script':'romanization'} for ${cities[i][0]}`);});
      all.disabled=both;all.textContent=flipped.size===cities.length?'Show original scripts':'Romanize all';
      say(root,both?'Showing both is easier when there is room. The swap earns its place in narrow table columns.':flipped.size===cities.length?'All romanized: easy to pronounce and compare, but the original spellings are out of sight.':'The small arrows show which cells can change. Without that cue, the second reading would go unnoticed.');
    }
    root.querySelectorAll('[data-flip]').forEach(el=>el.addEventListener('click',()=>{const i=Number(el.dataset.flip);flipped.has(i)?flipped.delete(i):flipped.add(i);draw();}));
    all.addEventListener('click',()=>{if(flipped.size===cities.length)flipped.clear();else cities.forEach((_,i)=>flipped.add(i));draw();});
    bind(root,settings,draw);
  };

  /* ---------- Derivation chain ---------- */
  const pictures={
    wind:'<path d="M-24 -7H8A8 8 0 1 0 0 -15M-24 3H17A8 8 0 1 1 9 11M-16 13H-2" fill="none" stroke="#3a78a8" stroke-width="4" stroke-linecap="round"/>',
    eye:'<path d="M-26 0Q0 -25 26 0Q0 25 -26 0Z" fill="#fff" stroke="#232638" stroke-width="3"/><circle r="9" fill="#b9520b"/><circle r="4" fill="#232638"/>',
    windeye:'<path d="M-26 0Q0 -25 26 0Q0 25 -26 0Z" fill="#dff0f8" stroke="#232638" stroke-width="3"/><path d="M-13 -4H5A4 4 0 1 0 1 -8M-13 3H9A4 4 0 1 1 5 7" fill="none" stroke="#3a78a8" stroke-width="3" stroke-linecap="round"/>',
    shutter:'<rect x="-19" y="-21" width="38" height="42" rx="3" fill="#7a5138"/><rect x="-13" y="-15" width="26" height="30" fill="#dff0f8"/><path d="M-13 0H13M0 -15V15" stroke="#7a5138" stroke-width="4"/>',
    window:'<rect x="-21" y="-23" width="42" height="46" rx="3" fill="#fff" stroke="#3438a7" stroke-width="4"/><path d="M-19 7L-5 -7L5 4L11 -2L19 7V21H-19Z" fill="#8fc3a4"/><circle cx="9" cy="-12" r="5" fill="#f3a45c"/><path d="M0 -21V21" stroke="#3438a7" stroke-width="3"/>',
    whitehead:'<path d="M-16 24V-2A16 18 0 0 1 16 -2V24Z" fill="#232638"/><path d="M-12 0A12 14 0 0 1 12 0Q0 9 -12 0Z" fill="#fff"/><circle cx="4" cy="-4" r="2.500" fill="#232638"/><path d="M12 -4L26 0L12 4Z" fill="#f38b31"/>',
    fat:'<circle r="22" fill="#f6cdb6"/><path d="M-10 -4Q0 6 10 -4" fill="none" stroke="#b5502c" stroke-width="3" stroke-linecap="round"/><circle cy="11" r="2" fill="#b5502c"/>',
    penguin:'<ellipse cy="2" rx="17" ry="24" fill="#232638"/><ellipse cy="7" rx="11" ry="17" fill="#fff"/><circle cx="-5" cy="-11" r="2.500" fill="#fff"/><circle cx="5" cy="-11" r="2.500" fill="#fff"/><path d="M-4 -7H4L0 0Z" fill="#f38b31"/><path d="M-12 26H-2M2 26H12" stroke="#f38b31" stroke-width="4" stroke-linecap="round"/>',
    mouse:'<path d="M17 7Q32 9 26 -9" fill="none" stroke="#a5788a" stroke-width="3"/><path d="M-26 8Q-14 -14 6 -11Q20 -8 19 9Z" fill="#8c8499"/><circle cx="-7" cy="-11" r="7" fill="#c9a9b6"/><circle cx="-15" cy="1" r="2" fill="#232638"/>',
    small:'<circle r="22" fill="none" stroke="#8c8499" stroke-width="3" stroke-dasharray="5 5"/><circle r="7" fill="#8c8499"/><path d="M-17 -17L-8 -8M17 17L8 8" stroke="#8c8499" stroke-width="3"/>',
    arm:'<path d="M-25 4Q-8 -15 7 -4L6 -19Q12 -28 21 -20L25 4Q24 17 11 19Q-8 24 -25 19Z" fill="#d99a6c"/><path d="M-13 1Q-3 -7 6 3" fill="none" stroke="#8a4f2c" stroke-width="3" stroke-linecap="round"/><path d="M8 -15H20" stroke="#8a4f2c" stroke-width="2" stroke-linecap="round"/>'};
  /* from: earlier nodes that flow in. weight sets stream width. */
  const words={
    window:{title:'window',notes:['Start with two Old Norse words: one for wind, one for eye.','Put together they made vindauga, a “wind-eye”: an opening that let in air.','English borrowed it as windowe.','Today most windows are glass and keep the wind out. The old picture is still inside the spelling.'],
      nodes:[['Old Norse','vindr','wind','wind',100,80,0],['Old Norse','auga','eye','eye',100,240,0],['Old Norse','vindauga','wind + eye','windeye',310,160,1,[[0,30],[1,30]]],['Middle English','windowe','window','shutter',490,160,2,[[2,44]]],['English today','window','window','window',660,160,3,[[3,44]]]]},
    penguin:{title:'penguin',notes:['Two possible beginnings. Neither is proven, so both stay on the page.','The wide stream is the likelier source, Welsh pen gwyn. The thin dashed one, Latin pinguis, is considered less likely. The first known use in English is from 1578.'],
      nodes:[['Welsh','pen gwyn','white head','whitehead',130,80,0],['Latin','pinguis','fat','fat',130,240,0],['English, 1578','penguin','penguin','penguin',560,160,1,[[0,40,'likely'],[1,10,'doubtful']]]]},
    muscle:{title:'muscle',notes:['Latin mus meant mouse. The ending -culus made things small.','A musculus was a little mouse. Romans saw one moving under the skin of an arm.','English kept the word and lost the mouse.'],
      nodes:[['Latin','mus','mouse','mouse',110,80,0],['Latin ending','-culus','small','small',110,240,0],['Latin','musculus','little mouse','mouse',360,160,1,[[0,34],[1,16]]],['English today','muscle','muscle','arm',620,160,2,[[2,44]]]]}};
  const stream=(a,b,w,kind)=>{const [x1,y1,x2,y2]=[a[4],a[5],b[4],b[5]],m=(x1+x2)/2;return `<path class="stream ${kind||''}" data-step="${b[6]}" pathLength="1" d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}" stroke-width="${w}"/>`;};
  demos['derivation-chain']=root=>{
    const settings={word:'window',view:'river',step:3};
    root.innerHTML=frame({title:'Words flow into each other.',lead:'Choose a word and move through time. The pictures show what people had in mind.',className:'derive-demo',
      controls:segments('word','Word',Object.keys(words).map(w=>[w,w]),'window')+segments('view','Draw it as',[['river','A river'],['boxes','Boxes']],'river')+range('step','Step',0,3,3),
      body:`<div class="wide-scroll" tabindex="0" role="group" aria-label="Word history, scrolls sideways on small screens"><div class="derive-stage"></div></div>${reading}<details class="text-version"><summary>This history in words</summary><ol data-history></ol></details>`,
      foot:'Etymologies from the dictionaries listed under Sources. Pictures are original and interpretive.'});
    const slider=root.querySelector('[data-range="step"]'),output=root.querySelector('[data-output="step"]'),stage=root.querySelector('.derive-stage');
    bind(root,settings,changed=>{
      const word=words[settings.word],last=word.notes.length-1;
      if(changed!=='step'){slider.max=last;settings.step=last;slider.value=last;output.textContent=last;
        stage.innerHTML=settings.view==='river'?`<svg viewBox="0 0 760 334" role="img" aria-label="Origins of the word ${word.title}, described in the list below">${word.nodes.flatMap(n=>(n[7]||[]).map(([from,w,kind])=>stream(word.nodes[from],n,w,kind))).join('')}${word.nodes.map(([lang,text,meaning,pic,x,y,step])=>`<g class="derive-node" data-step="${step}" transform="translate(${x} ${y})"><circle r="39"/><g>${pictures[pic]}</g><text class="derive-lang" y="-49">${lang}</text><text class="derive-word" y="60">${text}</text>${meaning===text?'':`<text class="derive-mean" y="77">“${meaning}”</text>`}</g>`).join('')}</svg>`
          :`<div class="derive-boxes">${word.nodes.map(([lang,text,meaning,,,,step],i)=>`${i?`<b data-step="${step}">${step===0?(settings.word==='penguin'?'or':'+'):'→'}</b>`:''}<div data-step="${step}"><small>${lang}</small><strong>${text}</strong><span>“${meaning}”</span></div>`).join('')}</div>`;
        root.querySelector('[data-history]').innerHTML=word.notes.map(n=>`<li>${n}</li>`).join('');}
      stage.querySelectorAll('[data-step]').forEach(el=>el.classList.toggle('future',Number(el.dataset.step)>settings.step));
      say(root,word.notes[settings.step]+(settings.view==='boxes'?' Boxes are quicker to scan, but every link looks equally certain.':''));
    });
  };

  /* ---------- Inline spoiler ---------- */
  const secrets=[[3,'the grove repeats a voice that is not hers'],[6,'the captain sank the ship himself'],[8,'the blue lamp was a warning, and she lit it']];
  demos['inline-spoiler']=root=>{
    const settings={read:4,mask:'bar'};let manual={};
    root.innerHTML=frame({title:'Read without finding out.',lead:'Press a hidden phrase to reveal it, or tell the page how far you have read.',className:'spoiler-demo',
      controls:range('read','Read up to chapter',0,8,4)+segments('mask','Hide with',[['bar','Bar'],['blur','Blur'],['label','Label']],'bar'),
      body:`<article class="spoiler-page"><p class="eyebrow">Character</p><h3>Ada of Lanternhead</h3><p>Ada keeps the lamp at the edge of the Salt Road. In the woods she learns that <span data-secret="0"></span>. She boards the wreck of the Marguerite expecting a storm story, but <span data-secret="1"></span>. By the end it is clear that <span data-secret="2"></span>.</p></article>${reading}`,
      foot:'Hidden phrases are also hidden from screen readers until they are opened. Original sample text.'});
    function draw(){
      let open=0;
      root.querySelectorAll('[data-secret]').forEach(el=>{
        const i=Number(el.dataset.secret),[chapter,text]=secrets[i],on=manual[i]??chapter<=settings.read;open+=on;
        el.className='spoiler '+(on?'open':settings.mask);el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-expanded',String(on));
        el.setAttribute('aria-label',on?text+'. Hide this again':`Hidden: spoiler for chapter ${chapter}. Show it`);
        el.innerHTML=!on&&settings.mask==='label'?`Chapter ${chapter} spoiler`:`<span aria-hidden="true">${text}</span>`;
      });
      say(root,open===3?'Everything is open. Someone who has finished the book never has to press anything.':settings.mask==='blur'?'Blur looks light, but short words can sometimes be guessed from their shape.':settings.mask==='label'?'The label says what kind of spoiler this is, so people can decide before they press.':`${3-open} of 3 phrases are hidden. The bar keeps the length of the sentence but does not say what it protects.`);
    }
    root.querySelectorAll('[data-secret]').forEach(el=>{
      const flip=()=>{const i=el.dataset.secret;manual[i]=!(manual[i]??secrets[i][0]<=settings.read);draw();};
      el.addEventListener('click',flip);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip();}});
    });
    bind(root,settings,changed=>{if(changed==='read')manual={};draw();});
  };

  /* ---------- Sparse date timeline ---------- */
  const dates=[[1868,'The lamp is lit','A keeper moves in with two goats.'],[1876,'The fog bell arrives','It is rung by hand for eleven years.'],[1884,'The second keeper','She starts the logbook that survives.'],[1941,'The lamp goes dark','Coastal lights are switched off.'],[2019,'The lamp is automated','The logbook ends mid-page.']];
  demos['sparse-timeline']=root=>{
    const settings={scale:'true',labels:'one'};let at=3;
    const spots={true:dates.map(([y])=>(y-1868)/151*100),even:[0,25,50,75,100],broken:[0,16,32,66,100]};
    root.innerHTML=frame({title:'Five dates in 151 years.',lead:'Change the scale and see what happens to the long silence in the middle.',className:'sparse-demo',
      controls:segments('scale','Scale',[['true','True to time'],['broken','Marked breaks'],['even','Evenly spaced']],'true')+segments('labels','Labels',[['one','Selected date'],['all','All dates']],'one'),
      body:`<div class="wide-scroll"><div class="sparse-stage"><div class="sparse-line"></div><span class="sparse-break" style="left:49%"></span><span class="sparse-break" style="left:83%"></span>${dates.map(([year,title],i)=>`<button type="button" class="sparse-point" data-date="${i}" aria-label="${year}: ${title}"><i></i><span>${year}</span></button>`).join('')}</div></div><div class="sparse-card"><button type="button" class="demo-action" data-go="-1">Earlier</button><div aria-live="polite"><h3></h3><p></p></div><button type="button" class="demo-action" data-go="1">Later</button></div>${reading}`,
      foot:'Earlier and Later reach every date, even where points sit close together. Invented lighthouse.'});
    const demo=root.querySelector('.sparse-demo');
    function draw(){
      demo.dataset.scale=settings.scale;demo.dataset.labels=settings.labels;
      root.querySelectorAll('[data-date]').forEach(el=>{const i=Number(el.dataset.date);el.style.left=spots[settings.scale][i]+'%';el.setAttribute('aria-pressed',String(i===at));el.classList.toggle('low',i%2===1);});
      root.querySelector('.sparse-card h3').textContent=dates[at][0]+': '+dates[at][1];root.querySelector('.sparse-card p').textContent=dates[at][2];
      root.querySelector('[data-go="-1"]').disabled=at===0;root.querySelector('[data-go="1"]').disabled=at===dates.length-1;
      reveal(root,.05+spots[settings.scale][at]/100*.9);
      say(root,{true:'The gap is part of the story. Three events in sixteen years, then almost nothing for a lifetime.',broken:'The slashes admit that time was cut out. Readers can see the early years clearly and still know that the distances are not equal.',even:'Tidy, and misleading. Eight years and seventy-eight years now look the same.'}[settings.scale]);
    }
    root.querySelectorAll('[data-date]').forEach(el=>el.addEventListener('click',()=>{at=Number(el.dataset.date);draw();}));
    root.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>{at+=Number(el.dataset.go);draw();if(el.disabled)root.querySelector(`[data-go="${-el.dataset.go}"]`).focus();}));
    bind(root,settings,draw);
  };

  /* ---------- Card sketches ---------- */
  const dot=(x,y,c='#3438a7',r=11)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  Object.assign(window.DesignpediaPatternDemos.sketches,{
    'relationship-chart':'<g fill="none" stroke-width="3"><path d="M140 26H190M165 26V62H250V92" stroke="#3438a7"/><path d="M165 62H80V92" stroke="#c9cde0" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M165 62V92" stroke="#c9cde0"/></g>'+dot(130,26)+dot(200,26)+dot(80,102,'#c9cde0')+dot(165,102,'#c9cde0')+dot(250,102,'#b9520b'),
    'provenance-chain':'<g fill="none" stroke="#7f89a6" stroke-width="3"><path d="M52 46H112M140 46H200"/><path d="M228 46H288" stroke="#a13c3c" stroke-dasharray="7 5"/><path d="M214 62V104H126V66"/></g><path d="M119 72L126 60L133 72Z" fill="#7f89a6"/>'+dot(38,46)+dot(126,46,'#f38b31',14)+dot(214,46)+'<text x="296" y="53" font-size="20" fill="#a13c3c">?</text>',
    'interactive-map':'<rect x="35" y="10" width="260" height="110" rx="8" fill="#a9d3df"/><path d="M58 60C70 28 120 26 142 48S130 104 96 102 48 88 58 60Z" fill="#f0dfb4"/><path d="M190 36C210 24 250 28 256 50S224 78 204 72 176 48 190 36Z" fill="#f0dfb4"/><path d="M92 62Q150 110 214 52" fill="none" stroke="#c4473a" stroke-width="3" stroke-dasharray="7 5"/><path d="M85 74L88 46H96L99 74Z" fill="#fff"/><path d="M87 46L92 38L97 46Z" fill="#c4473a"/><path d="M232 10H287Q295 10 295 18V112Q295 120 287 120H214Q240 100 226 84Q250 70 238 48Q252 30 232 10Z" fill="#e6e9f3"/>',
    'appearances-grid':Array.from({length:24},(_,i)=>`<rect x="${43+(i%8)*31}" y="${22+Math.floor(i/8)*31}" width="26" height="26" rx="4" fill="${[3,12,17].includes(i)?'#fff':i%7===5?'#ffdfbd':'#f3a83f'}" stroke="#b9700b" stroke-width="1.500" ${i%7===5?'stroke-dasharray="4 3"':''}/>`).join(''),
    'coverage-bar':'<rect x="35" y="20" width="260" height="22" rx="4" fill="#d5d9e8"/><rect x="95" y="20" width="40" height="22" fill="#7d5a14"/><rect x="137" y="20" width="58" height="22" fill="#b9622b"/><path d="M95 44C95 70 35 64 35 88H130C130 66 135 66 135 44Z" fill="#7d5a14" opacity=".25"/><path d="M137 44C137 66 132 66 132 88H295C295 64 195 70 195 44Z" fill="#b9622b" opacity=".25"/><rect x="35" y="88" width="95" height="22" rx="4" fill="#7d5a14"/><rect x="132" y="88" width="163" height="22" rx="4" fill="#b9622b"/>',
    'script-swap':'<rect x="40" y="34" width="110" height="60" rx="9" fill="#fff"/><rect x="180" y="34" width="110" height="60" rx="9" fill="#3438a7"/><text x="95" y="73" text-anchor="middle" font-size="26" fill="#232638" lang="ja">東京</text><text x="235" y="72" text-anchor="middle" font-size="20" fill="#fff">Tōkyō</text><text x="165" y="70" text-anchor="middle" font-size="16" fill="#53617d">⇄</text>',
    'derivation-chain':'<path d="M60 32C150 32 130 65 220 65" fill="none" stroke="#9cc7de" stroke-width="18"/><path d="M60 98C150 98 130 65 220 65" fill="none" stroke="#f3c9a1" stroke-width="18"/><path d="M200 65H285" stroke="#8f93d6" stroke-width="26"/><g fill="#fff" stroke="#232638" stroke-width="2"><circle cx="60" cy="32" r="19"/><circle cx="60" cy="98" r="19"/><circle cx="276" cy="65" r="24"/></g><g transform="translate(60 32) scale(.5)">'+pictures.wind+'</g><g transform="translate(60 98) scale(.5)">'+pictures.eye+'</g><g transform="translate(276 65) scale(.62)">'+pictures.window+'</g>',
    'inline-spoiler':'<g fill="#c3c9dd"><rect x="45" y="26" width="240" height="11" rx="3"/><rect x="45" y="51" width="66" height="11" rx="3"/><rect x="45" y="76" width="150" height="11" rx="3"/><rect x="45" y="101" width="190" height="11" rx="3"/></g><rect x="118" y="46" width="150" height="21" rx="5" fill="#232638"/><path d="M160 86L176 58L180 74L195 76Z" fill="#fff" stroke="#232638" stroke-width="2" transform="translate(28 -6)"/>',
    'sparse-timeline':'<path d="M35 62H295" stroke="#aab1c9" stroke-width="4"/>'+[44,62,80,168].map(x=>dot(x,62,'#3438a7',7)).join('')+dot(286,62,'#b9520b',10)+'<text x="286" y="96" text-anchor="middle" font-size="14" fill="#232638">2019</text>'
  });
})();
