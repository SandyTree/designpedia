/* Demonstrations for the entries in wiki-patterns-content.js. They register on the shared pattern demo object. The Salt Road and its people are invented; all artwork is original. */
(() => {
  const {demos,frame:baseFrame,segments,range,bind,portrait,people}=window.DesignpediaPatternDemos;
  const frame=options=>baseFrame({...options,className:'wiki-demo '+(options.className||'')});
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
    0:[390,58],1:[510,58],6:[80,206],3:[220,206],5:[450,206],4:[680,206],10:[820,206],7:[80,354],8:[220,354],2:[450,354],9:[680,354],11:[820,354]};
  const parents={3:[0,1],4:[0,1],5:[0,1],7:[6,3],8:[6,3],9:[4,10],11:[4,10]};
  const couples=[[0,1],[6,3],[4,10]];
  /* Each stretch of line is drawn once. kids: the children whose descent it carries, so a shared trunk never lies under a branch of another kind. */
  const ties=[
    {d:'M450 58V132',kind:'recorded',kids:[3,4,5]},{d:'M450 132H220V174',kind:'recorded',kids:[3]},{d:'M450 132H680V174',kind:'recorded',kids:[4]},{d:'M450 134V174',kind:'adopted',kids:[5],label:['adopted',460,160]},
    {d:'M150 206V280',kind:'recorded',kids:[7,8]},{d:'M150 280H80V322',kind:'recorded',kids:[7]},{d:'M152 280H220V322',kind:'disputed',kids:[8],label:['disputed',230,308]},
    {d:'M750 206V280',kind:'recorded',kids:[9,11]},{d:'M750 280H680V322',kind:'recorded',kids:[9]},{d:'M750 280H820V322',kind:'recorded',kids:[11]},
    {d:'M420 58H480',kind:'married',pair:[0,1],heart:[450,58]},{d:'M110 206H190',kind:'married',pair:[6,3],heart:[150,206]},{d:'M710 206H790',kind:'married',pair:[4,10],heart:[750,206]},
    {d:'M450 266V322',kind:'ward',pair:[5,2],label:['ward',460,300]}];
  const kinds={recorded:'Recorded',disputed:'Disputed',adopted:'Adopted',married:'Married',ward:'Household tie, not descent'};
  const generations=(id,next)=>{const found=new Map([[id,0]]);for(const [who,depth] of found)for(const n of next(who))if(!found.has(n))found.set(n,depth+1);return found;};
  const childrenOf=id=>Object.keys(parents).map(Number).filter(c=>parents[c].includes(id));
  const up=id=>generations(id,n=>parents[n]||[]),down=id=>generations(id,childrenOf);
  const partnerOf=id=>couples.find(c=>c.includes(id))?.find(n=>n!==id);
  const N=id=>`<strong>${people[id]}</strong>`;
  /* How two people are connected: the people on the path and a sentence about it. */
  function connect(a,b){
    const A=up(a),B=up(b),shared=[...A.keys()].filter(n=>B.has(n));
    if(shared.length){
      const steps=Math.min(...shared.map(n=>A.get(n)+B.get(n))),top=shared.filter(n=>A.get(n)+B.get(n)===steps),path=new Set([a,b,...top]);
      for(const [start,line] of [[a,A],[b,B]])for(const n of line.keys())if(top.some(t=>up(n).has(t))&&up(start).has(n))path.add(n);
      const [x,y,near,far]=A.get(top[0])<=B.get(top[0])?[a,b,A.get(top[0]),B.get(top[0])]:[b,a,B.get(top[0]),A.get(top[0])];
      const adopted=path.has(5),names=joinNames(top.map(N));
      let text=near===0?(far===1?`${N(x)} is ${N(y)}’s ${adopted?'adoptive ':''}parent.`:`${N(x)} is ${N(y)}’s grandparent.`)
        :near===1&&far===1?`${N(x)} and ${N(y)} are siblings${adopted?' by adoption':''}. Their parents are ${names}.`
        :near===1?`${N(x)} is a sibling${adopted?', by adoption,':''} of one of ${N(y)}’s parents. The lines meet at ${names}.`
        :`${N(x)} and ${N(y)} are cousins. Both lines meet at ${names}.`;
      if(path.has(8))text+=' Ivo’s own link is disputed, so this answer is too.';
      return {path,text};
    }
    if(partnerOf(a)===b)return {path:new Set([a,b]),text:`${N(a)} and ${N(b)} are married.`};
    if([a,b].sort().join()==='2,5')return {path:new Set([2,5]),ward:true,text:'<strong>Chidi</strong> grew up as <strong>Farah</strong>’s ward. It is a household tie, not descent.'};
    if(a===2||b===2)return {path:new Set([a,b]),text:'<strong>Chidi</strong> has no family line in this chart, only a household tie to Farah.'};
    for(const [x,y] of [[a,b],[b,a]]){const p=partnerOf(x);if(p!==undefined&&[...up(p).keys()].some(n=>up(y).has(n))){const inner=connect(p,y);return {path:new Set([x,...inner.path]),text:`${N(x)} is connected through marriage to ${N(p)}. ${inner.text}`};}}
    const p=partnerOf(a),q=partnerOf(b),inner=connect(p,q);return {path:new Set([a,b,...inner.path]),text:`${N(a)} and ${N(b)} are connected only by marriage. ${inner.text}`};
  }
  demos['relationship-chart']=root=>{
    const settings={trace:'up',lines:'kinds'};let pinned=9,shown=9,two=[7,9];
    root.innerHTML=frame({title:'Follow one person through the family.',lead:'Point at someone to trace their line, or press to keep it. Choose “Between two” to ask how any two people are related.',className:'kin-demo',
      controls:segments('trace','Trace',[['up','Ancestors'],['down','Descendants'],['pair','Between two'],['off','Nothing']],'up')+segments('lines','Line styles',[['kinds','One for each kind'],['same','All the same']],'kinds'),
      body:`<div class="wide-scroll" tabindex="0" role="group" aria-label="Family chart, scrolls sideways on small screens"><div class="kin-stage"><svg viewBox="0 0 900 430" aria-hidden="true">${ties.map(({d,kind,heart,label},i)=>`<g class="kin-tie" data-tie="${i}" data-kind="${kind}"><path d="${d}"/>${heart?`<path class="kin-heart" d="M0 7C-12 -2 -7 -10 0 -4C7 -10 12 -2 0 7Z" transform="translate(${heart})"/>`:''}${label?`<text x="${label[1]}" y="${label[2]}">${label[0]}</text>`:''}</g>`).join('')}</svg>${Object.entries(kin).map(([id,[x,y]])=>`<button type="button" class="kin-person" data-person="${id}" style="left:${x/9}%;top:${y/4.3}%"><span>${portrait(id).svg}</span>${people[id]}</button>`).join('')}</div></div><ul class="line-key" aria-label="Line styles">${Object.entries(kinds).map(([kind,label])=>`<li><svg viewBox="0 0 34 10" aria-hidden="true"><g class="kin-tie" data-kind="${kind}"><path d="M2 5H32"/></g></svg>${label}</li>`).join('')}</ul>${reading}<details class="text-version"><summary>The same family in words</summary><ul><li>Ada and Bo are married. Their children are Dalia and Eun, and they adopted Farah.</li><li>Dalia and Gus are married. Hana is their child. Sources disagree about whether Ivo is.</li><li>Eun and Kai are married. Their children are June and Lea.</li><li>Chidi grew up in Farah’s household as a ward.</li></ul></details>`,
      foot:'Hover only previews. Pressing keeps the trace, so it works with touch and keyboard. Invented family.'});
    const demo=root.querySelector('.kin-demo');
    function draw(){
      const id=shown,mode=settings.trace,line=mode==='up'?up(id):mode==='down'?down(id):null,answer=mode==='pair'?connect(...two):null;
      const set=answer?answer.path:line&&new Set(line.keys()),chosen=mode==='pair'?two:[id];
      const kidLit=c=>set.has(c)&&(parents[c]||[]).some(p=>set.has(p));
      const partners=new Set(set?[...set].filter(kidLit).flatMap(c=>parents[c]).filter(p=>!set.has(p)):[]);
      demo.dataset.lines=settings.lines;
      root.querySelectorAll('[data-person]').forEach(el=>{const n=Number(el.dataset.person);el.classList.toggle('dim',!!set&&!set.has(n));el.classList.toggle('partner',partners.has(n));el.classList.toggle('chosen',!!set&&chosen.includes(n));el.setAttribute('aria-pressed',String(!!set&&(mode==='pair'?two.includes(n):n===pinned)));});
      root.querySelectorAll('[data-tie]').forEach(el=>{const {kind,kids,pair}=ties[el.dataset.tie];
        const on=!set||(kids?kids.some(kidLit):kind==='ward'?!!answer?.ward:pair.every(p=>set.has(p)||partners.has(p)));el.classList.toggle('dim',!on);});
      if(!set)return say(root,settings.lines==='same'?'Every line at once, all alike. Nothing shows that one child is adopted, one is disputed, and one is not a child at all.':'Every line at once. It is a good overview, but hard work if you only want to know about one person.');
      if(answer)return say(root,answer.text+' Press another person to compare.');
      if(settings.lines==='same'&&[2,5,8].includes(id))return say(root,`With one line style, ${people[id]} looks like any other child. The chart now claims more than it knows.`);
      const others=[...line].filter(([n])=>n!==id),steps=[...new Set(others.map(([,g])=>g))].map(g=>joinNames(others.filter(o=>o[1]===g).map(o=>people[o[0]])));
      const extra=mode==='up'?{8:' The dotted step is disputed, and the chart says so.',5:' The dashes mark an adoption.',2:' Chidi is a ward, so there is no line of descent to follow.'}[id]:id===5?' Chidi is a ward, not a child, so the trace stops here.':'';
      say(root,`${N(id)}: ${steps.length?(mode==='up'?['parents ','grandparents ']:['children ','grandchildren ']).slice(0,steps.length).map((w,i)=>w+steps[i]).join('; ')+'.':mode==='up'?'no ancestors in this chart.':'no descendants in this chart.'}${extra||''}`);
    }
    root.querySelectorAll('[data-person]').forEach(el=>{
      const id=Number(el.dataset.person),peek=n=>{if(settings.trace!=='pair'){shown=n;draw();}};
      el.addEventListener('click',()=>{if(settings.trace==='pair'){two=[two[0]===id?two[1]:two[1]===id?two[0]:two[1],id];}else pinned=shown=id;draw();});
      el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')peek(id);});
      el.addEventListener('pointerleave',()=>peek(pinned));
      el.addEventListener('focus',()=>peek(id));el.addEventListener('blur',()=>peek(pinned));
    });
    bind(root,settings,draw);reveal(root,kin[pinned][0]/900);
  };

  /* ---------- Provenance chain ---------- */
  const holders=[[0,80,140],[1,270,140],[2,460,140],[3,690,72],[4,690,226]];
  const caseArt='<circle r="17" fill="#fff"/><circle r="15" fill="#b98324"/><circle r="10.5" fill="#fff6e0"/><path d="M0 -10V-7M0 10V7M-10 0H-7M10 0H7" stroke="#8a5a14" stroke-width="1.6"/>';
  const needleArt='<path d="M0 -9L3.6 0H-3.6Z" fill="#c4473a"/><path d="M0 9L3.6 0H-3.6Z" fill="#3438a7"/>';
  const moves=[
    {text:'Ada makes a brass compass.',main:0,needle:0},
    {d:'M120 140H230',kind:'given',label:'given',at:[174,130],text:'Ada gives the compass to Bo.',main:1,needle:1},
    {d:'M310 140H420',kind:'taken',label:'stolen',at:[364,130],text:'Chidi steals it from Bo.',main:2,needle:2},
    {d:'M500 126H545V72H650',kind:'given',label:'needle sold',at:[598,62],text:'Chidi takes it apart and sells the needle to Dalia.',main:2,needle:3},
    {d:'M500 154H545V226H650',kind:'lent',label:'case lent',at:[598,216],text:'Chidi lends the empty case to Eun.',main:4,needle:3},
    {d:'M690 288V314H270V206',kind:'given',label:'case returned',at:[480,305],text:'Eun recognises the case and returns it to Bo.',main:1,needle:3},
    {d:'M730 72H822',kind:'lost',label:'lost at sea',at:[775,62],text:'Dalia loses the needle at sea. Its line ends without a holder.',main:1,needle:null}];
  demos['provenance-chain']=root=>{
    const settings={step:6,lines:'kinds'};
    root.innerHTML=frame({title:'Who has the compass now?',lead:'Move through the handovers. The compass is taken apart on the way, so follow both the case and the needle.',className:'prov-demo',
      controls:range('step','Handover',0,6,6)+segments('lines','Line styles',[['kinds','Show how it moved'],['same','All the same']],'kinds'),
      body:`<div class="wide-scroll" tabindex="0" role="group" aria-label="Provenance diagram, scrolls sideways on small screens"><svg class="prov-stage" viewBox="0 0 900 330" role="img" aria-label="A compass passes from Ada to Bo to Chidi, then is taken apart. The full story is listed below the diagram."><defs>${clip}<marker id="prov-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs>${moves.map((m,i)=>m.d?`<g class="prov-move" data-move="${i}" data-kind="${m.kind}"><path d="${m.d}" marker-end="url(#prov-arrow)"/><text x="${m.at[0]}" y="${m.at[1]}">${m.label}</text></g>`:'').join('')}${holders.map(([id,x,y],i)=>`<g class="prov-holder" data-holder="${i}"><circle cx="${x}" cy="${y}" r="37"/>${face(id,x,y,31)}<text x="${x}" y="${y+54}">${people[id]}</text></g>`).join('')}<g class="prov-part" data-part="main">${caseArt}</g><g class="prov-part" data-part="needle"><circle class="needle-disc" r="15"/>${needleArt}</g></svg></div><ul class="line-key prov-now"><li><svg viewBox="-18 -18 36 36" aria-hidden="true">${caseArt}</svg>Case: <strong data-now="main"></strong></li><li><svg viewBox="-18 -18 36 36" aria-hidden="true"><circle class="needle-disc" r="15"/>${needleArt}</svg>Needle: <strong data-now="needle"></strong></li></ul>${reading}<details class="text-version"><summary>The full record in words</summary><ol>${moves.map(m=>`<li>${m.text}</li>`).join('')}</ol></details>`,
      foot:'A return loops back to the earlier portrait instead of adding a second Bo. Invented object.'});
    bind(root,settings,()=>{
      const now=moves[settings.step],demo=root.querySelector('.prov-demo');demo.dataset.lines=settings.lines;demo.dataset.whole=String(now.main===now.needle);
      root.querySelectorAll('[data-move]').forEach(el=>{el.classList.toggle('future',Number(el.dataset.move)>settings.step);el.classList.toggle('latest',Number(el.dataset.move)===settings.step);});
      root.querySelectorAll('[data-holder]').forEach(el=>{const i=Number(el.dataset.holder);el.classList.toggle('future',!moves.slice(0,settings.step+1).some(m=>m.main===i||m.needle===i));el.classList.toggle('current',now.main===i||now.needle===i);});
      for(const part of ['main','needle']){const holder=now[part],at=holder===null?[848,72]:[holders[holder][1]+28,holders[holder][2]-28];root.querySelector(`[data-part="${part}"]`).style.transform=`translate(${at[0]}px,${at[1]}px)`;root.querySelector(`[data-now="${part}"]`).textContent=holder===null?'unknown, lost at sea':people[holders[holder][0]];}
      if(settings.step)reveal(root,(now.needle===null?800:now.main===moves[settings.step-1].main?690:holders[now.main][1])/900);
      say(root,settings.lines==='same'?`${now.text} The label is now the only sign of whether an exchange was fair.`:now.text);
    });
  };

  /* ---------- Interactive map ---------- */
  const land=['M70 150C90 90 170 70 230 95S330 150 310 215 250 320 180 325 60 280 55 225 58 180 70 150Z','M400 70C440 40 520 45 560 75S590 140 540 160 440 165 405 140 378 90 400 70Z','M480 270C530 235 640 230 700 265S745 360 690 400 560 425 505 390 440 305 480 270Z','M322 366C340 340 400 342 414 370S388 420 355 414 306 392 322 366Z','M684 92C712 70 756 84 758 116S722 156 698 144 662 108 684 92Z'];
  const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0H2V8H-2Z" fill="#7a5138"/><path d="M0 -20L10 1H-10Z" fill="#3f7d64"/></g>`;
  const hut=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M-7 -6H7V6H-7Z" fill="#fff6e4"/><path d="M-10 -5L0 -15L10 -5Z" fill="${c}"/><path d="M-2 0H2V6H-2Z" fill="#5b4a3f"/></g>`;
  const landmarks={
    light:'<path d="M-7 14L-4 -14H4L7 14Z" fill="#fff"/><path d="M-6 6H6L5.3 0H-5.3ZM-4.700 -6H4.700L4.200 -11H-4.200Z" fill="#c4473a"/><rect x="-5" y="-21" width="10" height="7" fill="#ffd46b"/><path d="M-7 -21L0 -28L7 -21Z" fill="#232638"/><path class="map-beam" d="M-5 -18L-40 -27V-9Z" fill="#ffd46b" opacity=".55"/>',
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
    ['beacon','Far Beacon',718,116,false,'Seen on the last page. Its page is still empty.']].map(([id,name,x,y,written,text],i)=>({id,name,x,y,written,text,chapter:i+1,land:[0,0,0,3,1,2,2,4][i]}));
  const legs=['M130 206Q168 214 188 244','M224 244Q252 226 238 194','M264 148Q346 184 362 342','M392 370Q470 300 478 154','M506 112Q584 160 562 284','M586 306Q616 298 640 326','M676 322Q726 240 718 162'];
  /* The chapter in which the last place on each island is reached, so the whole island comes out of the fog. */
  const landChapter=[3,5,7,4,8];
  demos['interactive-map']=root=>{
    const settings={view:'story',zoom:'far',chapter:4};let chosen=3;
    root.innerHTML=frame({title:'A map that keeps the story’s secrets.',lead:'Move through the chapters and the fog lifts. Go closer for detail and drag to look around, or ask the map what is still unwritten.',className:'map-demo',
      controls:segments('view','Show',[['story','Story so far'],['all','Every place'],['missing','What is missing']],'story')+segments('zoom','Distance',[['far','Whole map'],['near','Up close']],'far')+range('chapter','Read up to chapter',1,8,4),
      body:`<div class="map-layout"><div class="map-window"><svg viewBox="0 0 800 460" role="img" aria-label="Illustrated map of five islands. The places are listed as buttons after the map."><defs><filter id="map-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter><mask id="map-fog-mask"><rect x="-200" y="-200" width="1200" height="860" fill="#fff"/><g filter="url(#map-soft)">${places.map(p=>`<circle class="map-clear" data-clear="${p.chapter}" cx="${p.x}" cy="${p.y}" r="84"/>`).join('')}${land.map((d,i)=>`<path class="map-clear" data-clear="${landChapter[i]}" d="${d}" stroke="#000" stroke-width="44"/>`).join('')}${legs.map((d,i)=>`<path class="map-clear" data-clear="${i+2}" d="${d}" fill="none" stroke="#000" stroke-width="70" stroke-linecap="round"/>`).join('')}</g></mask><pattern id="map-waves" width="64" height="38" patternUnits="userSpaceOnUse"><path d="M6 12Q11 7 16 12T26 12M38 30Q43 25 48 30T58 30" fill="none" stroke="#7fb4c9" stroke-width="1.600" stroke-linecap="round"/></pattern><pattern id="map-mist" width="90" height="46" patternUnits="userSpaceOnUse"><path d="M4 18Q14 6 26 16Q38 8 46 20M48 40Q58 28 70 38Q80 31 88 40" fill="none" stroke="#c3c8da" stroke-width="2" stroke-linecap="round"/></pattern></defs><g class="map-camera"><rect x="-200" y="-200" width="1200" height="860" fill="#a9d3df"/><rect x="-200" y="-200" width="1200" height="860" fill="url(#map-waves)"/>${land.map(d=>`<path d="${d}" fill="none" stroke="#c4e4ea" stroke-width="30" stroke-linejoin="round"/>`).join('')}${land.map(d=>`<path d="${d}" fill="#f0dfb4" stroke="#b3935a" stroke-width="2"/>`).join('')}<g fill="#cfd9a0"><path d="M95 150C130 110 200 100 240 122S285 190 262 200 120 215 95 150Z"/><path d="M430 85C460 65 520 70 540 90S500 125 460 122 415 105 430 85Z"/><path d="M520 285C570 262 640 265 672 290S640 330 590 330 490 310 520 285Z"/></g><g class="map-close"><path d="M128 176L144 150L160 176ZM150 178L168 144L186 178Z" fill="#b8a07a"/><path d="M144 150L149 158H139ZM168 144L174 155H162Z" fill="#fff"/><path d="M96 262Q120 250 140 268T172 292" fill="none" stroke="#6fb0c4" stroke-width="4"/>${tree(520,84,.6)+tree(534,92,.6)+tree(560,386,.7)+tree(577,392,.7)+tree(620,270,.6)+tree(636,276,.6)+tree(268,246,.6)+tree(282,236,.6)}<g fill="none" stroke="#4d6f86" stroke-width="2"><path d="M330 300q6 -6 12 0q6 -6 12 0M352 288q5 -5 10 0q5 -5 10 0"/></g></g>${legs.map((d,i)=>`<path class="map-leg" data-leg="${i+2}" d="${d}" pathLength="1"/>`).join('')}<rect class="map-fog" x="-200" y="-200" width="1200" height="860" fill="#e6e9f3" mask="url(#map-fog-mask)"/><rect class="map-fog" x="-200" y="-200" width="1200" height="860" fill="url(#map-mist)" mask="url(#map-fog-mask)"/>${places.map((p,i)=>`<g class="map-place ${p.written?'':'unwritten'}" data-place="${i}" transform="translate(${p.x} ${p.y})"><circle class="map-halo" r="32" cy="-3"/><g class="map-art">${landmarks[p.id]}</g><text y="42">${p.name}</text></g>`).join('')}</g></svg><svg class="map-inset" viewBox="0 0 800 460" aria-hidden="true"><rect width="800" height="460" fill="#a9d3df"/><g data-inset-land>${land.map((d,i)=>`<path data-land="${i}" d="${d}" fill="#f0dfb4"/>`).join('')}</g><rect data-inset-view width="381" height="219" rx="8"/></svg></div><div class="map-side"><svg class="map-portrait" viewBox="-52 -40 104 68" aria-hidden="true" data-map-art></svg><p class="eyebrow" data-map-eyebrow></p><h3 data-map-name></h3><p data-map-text></p><p class="map-status" data-map-status></p></div></div><div class="map-places" role="group" aria-label="Places on the map">${places.map((p,i)=>`<button type="button" data-visit="${i}">${p.name}</button>`).join('')}<span data-ahead></span></div>${reading}`,
      foot:'Landmarks and place names open the same card. Original map of an invented story.'});
    const demo=root.querySelector('.map-demo'),camera=root.querySelector('.map-camera'),view=root.querySelector('.map-window');let pan=[0,0],dragged=false;const slider=root.querySelector('[data-range="chapter"]');
    const visible=p=>settings.view!=='story'||p.chapter<=settings.chapter;
    function draw(){
      demo.dataset.view=settings.view;demo.dataset.zoom=settings.zoom;slider.disabled=settings.view!=='story';
      const p=places[chosen],k=settings.zoom==='near'?2.1:1;
      const hold=(value,half,size)=>Math.min(size-half,Math.max(half,value));
      const cx=hold(p.x+pan[0],400/k,800),cy=hold(p.y+pan[1],230/k,460);pan=[cx-p.x,cy-p.y];
      camera.style.transform=`translate(${400-cx*k}px,${230-cy*k}px) scale(${k})`;
      root.querySelector('[data-inset-view]').setAttribute('transform',`translate(${cx-400/k} ${cy-230/k})`);
      root.querySelectorAll('[data-land]').forEach(el=>el.classList.toggle('unseen',settings.view==='story'&&Math.min(...places.filter(q=>q.land===Number(el.dataset.land)).map(q=>q.chapter))>settings.chapter));
      demo.dataset.finished=String(settings.chapter===places.length);
      root.querySelectorAll('[data-clear]').forEach(el=>el.classList.toggle('open',Number(el.dataset.clear)<=settings.chapter));
      root.querySelectorAll('[data-leg]').forEach(el=>el.classList.toggle('travelled',settings.view==='story'&&Number(el.dataset.leg)<=settings.chapter));
      root.querySelectorAll('[data-place]').forEach(el=>{const i=Number(el.dataset.place);el.classList.toggle('hidden-place',!visible(places[i]));el.classList.toggle('chosen',i===chosen);});
      root.querySelectorAll('[data-visit]').forEach(el=>{const i=Number(el.dataset.visit);el.hidden=!visible(places[i])||(settings.view==='missing'&&places[i].written);el.setAttribute('aria-pressed',String(i===chosen));});
      const ahead=places.filter(q=>!visible(q)).length;root.querySelector('[data-ahead]').textContent=ahead?`${ahead} still in the fog`:'';
      root.querySelector('[data-map-eyebrow]').textContent='First seen in chapter '+p.chapter;root.querySelector('[data-map-name]').textContent=p.name;root.querySelector('[data-map-art]').innerHTML=landmarks[p.id];root.querySelector('[data-map-text]').textContent=p.text;
      const status=root.querySelector('[data-map-status]');status.textContent=p.written?'Has a page':'No page yet';status.classList.toggle('unwritten',!p.written);
      say(root,settings.view==='missing'?'The same map is now a to-do list. Dashed outlines mark the two places without a page.':settings.view==='all'?'Useful for reference, but a new reader has just learned where the story ends.':settings.zoom==='near'?'Closer in, the map adds mountains, a river and trees. It shows new information instead of the same picture enlarged.':ahead?'The route and the clearing in the fog show how far the reader has come, without naming what lies ahead.':'The whole journey is visible. Nothing is left to spoil.');
    }
    const choose=i=>{chosen=i;pan=[0,0];draw();};
    /* Dragging moves the close view. A press that turns into a drag does not also choose a place. */
    let from=null;
    view.addEventListener('pointerdown',e=>{dragged=false;if(settings.zoom==='near')from=[e.clientX,e.clientY,...pan];});
    view.addEventListener('pointermove',e=>{
      if(!from)return;const dx=e.clientX-from[0],dy=e.clientY-from[1];if(!dragged&&Math.hypot(dx,dy)<5)return;
      if(!dragged){dragged=true;view.setPointerCapture(e.pointerId);view.classList.add('dragging');}
      const unit=800/view.clientWidth/2.1;pan=[from[2]-dx*unit,from[3]-dy*unit];draw();});
    for(const end of ['pointerup','pointercancel'])view.addEventListener(end,()=>{from=null;view.classList.remove('dragging');});
    root.querySelectorAll('[data-visit]').forEach(el=>el.addEventListener('click',()=>choose(Number(el.dataset.visit))));
    root.querySelectorAll('[data-place]').forEach(el=>el.addEventListener('click',()=>{if(!dragged&&visible(places[el.dataset.place]))choose(Number(el.dataset.place));}));
    bind(root,settings,changed=>{
      if(changed==='chapter'||(changed==='view'&&settings.view==='story'))chosen=settings.chapter-1;
      if(changed==='view'&&settings.view==='missing')chosen=places.findIndex(p=>!p.written);
      pan=[0,0];
      draw();
    });
  };

  /* ---------- Appearances grid ---------- */
  const cast=[[0,'AAAAAAAAMAAAAA.AAAAFAAAA'],[1,'.AAM..AAAA.MAAA..AFA.MA.'],[3,'....F..AAAAAAMAAAA.AAAAA'],[2,'..A.....M...AA.F..A....A']];
  const marks={A:['yes','appears'],F:['flash','appears in a flashback'],M:['mention','is mentioned'],'.':['none','does not appear']};
  demos['appearances-grid']=root=>{
    const settings={who:'0',code:'pattern'};let at=[0,8];
    root.innerHTML=frame({title:'Where does someone turn up?',lead:'Choose any cell, or use the arrow keys. Look at one character, or compare everyone.',className:'appear-demo',
      controls:segments('who','Show',[...cast.map(([id],i)=>[i,people[id]]),['all','Everyone']],'0')+segments('code','Cells',[['pattern','Colour and pattern'],['colour','Colour only']],'pattern'),
      body:`<div class="wide-scroll"><div class="appear-stage"></div></div><ul class="line-key">${Object.values(marks).map(([c,label])=>`<li><i class="appear-cell ${c}" aria-hidden="true"></i>${label[0].toUpperCase()+label.slice(1)}</li>`).join('')}</ul>${reading}`,
      foot:'Volumes stay as gaps in the row, so the grid keeps the shape of the books. Invented series.'});
    const stage=root.querySelector('.appear-stage'),demo=root.querySelector('.appear-demo');
    const count=(row,key)=>[...cast[row][1]].filter(c=>c===key).length;
    function select(row,col,focus){
      at=[row,col];
      stage.querySelectorAll('[data-cell]').forEach(el=>{const on=el.dataset.cell===row+'-'+col;el.tabIndex=on?0:-1;el.setAttribute('aria-pressed',String(on));if(on&&focus)el.focus();});
      const [id,run]=cast[row];if(!focus)reveal(root,(col+4)/28);
      const seen=count(row,'A')+count(row,'F'),first=[...run].findIndex(c=>c==='A'||c==='F')+1;
      say(root,`<strong>Chapter ${col+1}:</strong> ${people[id]} ${marks[run[col]][1]}. Across the series, ${people[id]} appears in ${seen} of 24 chapters${count(row,'F')?`, ${count(row,'F')===1?'one':count(row,'F')} of them only in a flashback`:''}, starting with chapter ${first}.${settings.code==='colour'?' Without patterns, these states depend on telling similar yellows apart.':''}`);
    }
    bind(root,settings,()=>{
      demo.dataset.code=settings.code;const rows=settings.who==='all'?cast.map((_,i)=>i):[Number(settings.who)];if(!rows.includes(at[0]))at[0]=rows[0];
      stage.innerHTML=`<div class="appear-row head" aria-hidden="true"><span></span>${[1,2,3].map(v=>`<b>Volume ${v}</b>`).join('')}<b>Appears</b></div>`+rows.map(r=>`<div class="appear-row" role="group" aria-label="${people[cast[r][0]]}"><span class="appear-name"><i>${portrait(cast[r][0]).svg}</i>${people[cast[r][0]]}</span>${[0,1,2].map(v=>`<div>${[...cast[r][1].slice(v*8,v*8+8)].map((c,i)=>{const n=v*8+i;return `<button type="button" class="appear-cell ${marks[c][0]}" data-cell="${r}-${n}" aria-label="Chapter ${n+1}: ${marks[c][1]}">${n+1}</button>`;}).join('')}</div>`).join('')}<span class="appear-total">${count(r,'A')+count(r,'F')} of 24</span></div>`).join('');
      stage.querySelectorAll('[data-cell]').forEach(el=>{
        const [r,c]=el.dataset.cell.split('-').map(Number);
        el.addEventListener('click',()=>select(r,c));
        el.addEventListener('keydown',e=>{const step={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[e.key];if(!step)return;e.preventDefault();select(Math.min(rows.at(-1),Math.max(rows[0],r+step[0])),Math.min(23,Math.max(0,c+step[1])),true);});
      });
      select(...at);
    });
  };

  /* ---------- Coverage bar ---------- */
  const pages=[22,30,26,34,28,24,36,30,26,24],book=pages.reduce((a,b)=>a+b,0);
  const starts=pages.map((_,i)=>pages.slice(0,i).reduce((a,b)=>a+b,0));
  /* [first page, last page, start minute, end minute]; null pages are new material */
  const episodes=[[[1,22,0,8],[null,null,8,10],[23,52,10,24]],[[53,78,0,9],[113,126,9,13],[79,112,13,24]],[[127,140,0,6],[null,null,6,11],[141,164,11,24]],[[null,null,0,2],[201,230,2,16],[231,244,16,24]]];
  const tones=['#2c6e75','#b9622b','#7a3f8f','#4d6a2c'];
  demos['coverage-bar']=root=>{
    const settings={episode:2,links:'on'};
    root.innerHTML=frame({title:'Which part of the book is this?',lead:'Pick an episode. The upper bar is the book, measured in pages. The lower bar is the episode, measured in minutes.',
      controls:segments('episode','Episode',[...[1,2,3,4].map(n=>[n,n]),['all','Whole season']],2)+segments('links','Connections',[['on','Ribbons'],['off','Colour only']],'on'),
      body:`<div class="wide-scroll" tabindex="0" role="group" aria-label="Coverage diagram, scrolls sideways on small screens"><div class="coverage-stage"></div></div><ul class="line-key"><li><i class="cover-swatch now"></i><span data-key-now></span></li><li data-key-other><i class="cover-swatch other"></i>In another episode</li><li><i class="cover-swatch none"></i>Hatched: cut from the book, or new on screen</li></ul>${reading}<details class="text-version"><summary>The matches as a table</summary><div class="coverage-table"></div></details>`,
      foot:'Each bar keeps its own unit. Widths are proportional within a bar, never between them. Invented adaptation.'});
    const X=p=>20+p/book*720,episodeTitle=n=>n==='all'?'The season · 96 minutes':`Episode ${n} · 24 minutes`;
    const chapterOf=p=>starts.findLastIndex(s=>p>s)+1;
    bind(root,settings,()=>{
      const all=settings.episode==='all',total=all?96:24,T=m=>20+m/total*720;
      const own=all?episodes.flatMap((parts,e)=>parts.map(([a,b,m,n])=>[a,b,m+e*24,n+e*24,e])):episodes[settings.episode-1],parts=own.filter(s=>s[0]),covered=parts.reduce((n,s)=>n+s[1]-s[0]+1,0),fresh=own.filter(s=>!s[0]).reduce((n,s)=>n+s[3]-s[2],0);
      const everywhere=episodes.flat().filter(s=>s[0]);let tone=0;const colored=own.map(s=>[...s,s[0]?tones[all?s[4]:tone++]:null]).map(s=>[...s.slice(0,4),s.at(-1)]);
      root.querySelector('.coverage-stage').innerHTML=`<svg viewBox="0 0 760 266" role="img" aria-label="${all?'The season':'Episode '+settings.episode} draws on ${covered} of ${book} pages. Details are in the table below."><defs><pattern id="cover-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#eceef5"/><rect width="3" height="8" fill="#b7bdd0"/></pattern><clipPath id="cover-book"><rect x="20" y="42" width="720" height="36" rx="6"/></clipPath><clipPath id="cover-film"><rect x="20" y="186" width="720" height="36" rx="6"/></clipPath></defs><text class="cover-title" x="20" y="16">The book · ${book} pages</text><text class="cover-title" x="20" y="256">${episodeTitle(settings.episode)}</text>${all?episodes.map((_,e)=>`<text class="cover-number" x="${T(e*24+12)}" y="238" fill="#30364d">Episode ${e+1}</text>${e?`<path d="M${T(e*24)} 180V228" stroke="#30364d" stroke-width="2"/>`:''}`).join(''):''}<g clip-path="url(#cover-book)"><rect x="20" y="42" width="720" height="36" fill="url(#cover-hatch)"/>${everywhere.map(([a,b])=>`<rect x="${X(a-1)}" y="42" width="${X(b)-X(a-1)}" height="36" fill="#c3c9dd"/>`).join('')}${colored.filter(s=>s[0]).map(([a,b,,,c])=>`<rect x="${X(a-1)}" y="42" width="${X(b)-X(a-1)}" height="36" fill="${c}"/>`).join('')}${starts.slice(1).map(s=>`<path d="M${X(s)} 42V78" stroke="#fff" stroke-width="2"/>`).join('')}</g>${starts.map((s,i)=>`<text class="cover-number" x="${X(s+pages[i]/2)}" y="36" fill="#30364d">${i+1}</text>`).join('')}${settings.links==='on'?colored.filter(s=>s[0]).map(([a,b,m,n,c])=>`<path d="M${X(a-1)} 80C${X(a-1)} 132 ${T(m)} 132 ${T(m)} 184H${T(n)}C${T(n)} 132 ${X(b)} 132 ${X(b)} 80Z" fill="${c}" class="cover-ribbon"><title>Chapter ${chapterOf(a)}, pages ${a} to ${b}</title></path>`).join(''):''}<g clip-path="url(#cover-film)">${colored.map(([a,,m,n,c])=>`<rect x="${T(m)}" y="186" width="${T(n)-T(m)-1.5}" height="36" fill="${c||'url(#cover-hatch)'}"/>`).join('')}</g>${colored.map(([a,b,m,n])=>`<text class="cover-number" x="${T((m+n)/2)}" y="209" fill="${a?'#fff':'#30364d'}">${a?(T(n)-T(m)>42?'Ch. ':'')+chapterOf(a):T(n)-T(m)>36?'New':''}</text>`).join('')}</svg>`;
      root.querySelector('[data-key-now]').textContent=all?'In the season, one colour for each episode':'In this episode';root.querySelector('[data-key-other]').hidden=all;
      root.querySelector('.coverage-table').innerHTML=`<table class="data-table"><thead><tr><th scope="col">Minutes</th><th scope="col">From the book</th></tr></thead><tbody>${own.map(([a,b,m,n])=>`<tr><td>${m} to ${n}</td><td>${a?`Chapter ${chapterOf(a)}, pages ${a} to ${b}`:'New material'}</td></tr>`).join('')}</tbody></table>`;
      const note={1:'The episode follows the book in order.',2:'The ribbons cross, because half of chapter 5 arrives before chapter 4.',3:'The hatched stretch was written for the screen.',4:'Chapter 7 is hatched in the book: no episode uses it.',all:'Chapters 7 and 10 never reach the screen, and only the first part of chapter 9 does.'}[settings.episode];
      say(root,`<strong>${covered} of ${book} pages, ${Math.round(covered/book*100)}% of the book.</strong> ${fresh?fresh+' minutes are new. ':''}${settings.links==='on'?note:'Without ribbons you have to match the colours by eye, and any change of order is easy to miss.'}`);
    });
  };

  /* ---------- Script swap ---------- */
  const cities=[['Tokyo','ja','東京','Tōkyō','Japanese','Japan'],['Seoul','ko','서울','Seoul','Korean','South Korea'],['Cairo','ar','القاهرة','al-Qāhira','Arabic','Egypt'],['Athens','el','Αθήνα','Athína','Greek','Greece'],['Kyiv','uk','Київ','Kyiv','Ukrainian','Ukraine'],['Beijing','zh','北京','Běijīng','Chinese','China']];
  demos['script-swap']=(root,{icon})=>{
    const settings={show:'swap'};const flipped=new Set([2]);
    root.innerHTML=frame({title:'One name, two ways to read it.',lead:'Press a name in the last column to switch between its own script and its romanisation.',className:'script-demo',
      controls:segments('show','Show',[['swap','One at a time'],['both','Both together']],'swap')+'<div class="script-all"><button type="button" class="demo-action" data-flip-all>Romanise all</button></div>',
      body:`<div class="wide-scroll script-scroll"><table class="script-table"><thead><tr><th scope="col">City</th><th scope="col">Country</th><th scope="col">Language</th><th scope="col" data-head></th><th scope="col" class="script-second">Romanisation</th></tr></thead><tbody>${cities.map(([city,lang,script,latin,language,country],i)=>{const native=`<span class="script-native" lang="${lang}" ${lang==='ar'?'dir="rtl"':''}>${script}</span>`,roman=`<span class="script-latin" lang="${lang}-Latn">${latin}</span>`;return `<tr><th scope="row">${city}</th><td>${country}</td><td>${language}</td><td class="script-cell"><button type="button" data-flip="${i}"><span class="script-window">${native}${roman}</span>${icon('translate')}</button><span class="script-plain">${native}</span></td><td class="script-second">${roman}</td></tr>`;}).join('')}</tbody></table></div>${reading}`,
      foot:'Rows and columns keep their size while the text changes, so nothing around a name moves.'});
    const all=root.querySelector('[data-flip-all]');
    function draw(){
      const both=settings.show==='both';root.querySelector('.script-demo').dataset.show=settings.show;root.querySelector('[data-head]').textContent=both?'Original script':'Name';
      root.querySelectorAll('[data-flip]').forEach(el=>{const i=Number(el.dataset.flip),on=flipped.has(i);el.setAttribute('aria-pressed',String(on));el.setAttribute('aria-label',`${on?cities[i][3]:cities[i][2]}. Show ${on?'original script':'romanisation'} for ${cities[i][0]}`);});
      all.disabled=both;all.textContent=flipped.size===cities.length?'Show original scripts':'Romanise all';
      say(root,both?'Both forms are visible, so nothing is hidden. The price is a fifth column, which a narrow page may not have.':flipped.size===cities.length?'All romanised: easy to pronounce and compare, but the original spellings are out of sight.':'One column holds both forms. The small icon shows which cells can change. Without it, the second reading would go unnoticed.');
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
    fat:'<path d="M-6 20V27M6 20V27" stroke="#e08a2e" stroke-width="3" stroke-linecap="round"/><ellipse cx="0" cy="5" rx="23" ry="18" fill="#f3c08a"/><ellipse cx="3" cy="10" rx="15" ry="11" fill="#fff1dd"/><circle cx="13" cy="-13" r="9" fill="#f3c08a"/><circle cx="16" cy="-15" r="2" fill="#232638"/><path d="M21 -14L30 -11L21 -9Z" fill="#e08a2e"/><path d="M-20 -3L-30 -10L-24 4Z" fill="#d99a55"/>',
    penguin:'<ellipse cy="2" rx="17" ry="24" fill="#232638"/><ellipse cy="7" rx="11" ry="17" fill="#fff"/><circle cx="-5" cy="-11" r="2.500" fill="#fff"/><circle cx="5" cy="-11" r="2.500" fill="#fff"/><path d="M-4 -7H4L0 0Z" fill="#f38b31"/><path d="M-12 26H-2M2 26H12" stroke="#f38b31" stroke-width="4" stroke-linecap="round"/>',
    mouse:'<path d="M17 7Q32 9 26 -9" fill="none" stroke="#a5788a" stroke-width="3"/><path d="M-26 8Q-14 -14 6 -11Q20 -8 19 9Z" fill="#8c8499"/><circle cx="-7" cy="-11" r="7" fill="#c9a9b6"/><circle cx="-15" cy="1" r="2" fill="#232638"/>',
    small:'<circle cx="-9" r="16" fill="#d9d4e0"/><path d="M-15 0H1M-4 -5L1 0L-4 5" fill="none" stroke="#6f667c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" r="6" fill="#6f667c"/>',
    arm:'<path d="M-25 4Q-8 -15 7 -4L6 -19Q12 -28 21 -20L25 4Q24 17 11 19Q-8 24 -25 19Z" fill="#d99a6c"/><path d="M-13 1Q-3 -7 6 3" fill="none" stroke="#8a4f2c" stroke-width="3" stroke-linecap="round"/><path d="M8 -15H20" stroke="#8a4f2c" stroke-width="2" stroke-linecap="round"/>'};
  /* from: earlier nodes that flow in. Each source gives its position, stream width, the offset where it arrives, and how sure the link is. */
  const words={
    window:{title:'window',notes:['Start with two Old Norse words: one for wind, one for eye.','Put together they made vindauga, a “wind-eye”: an opening that let in air.','English borrowed it as windowe.','Today most windows are glass and keep the wind out. The old picture is still inside the spelling.'],
      nodes:[['Old Norse','vindr','wind','wind',90,84,0],['Old Norse','auga','eye','eye',90,250,0],['Old Norse','vindauga','wind + eye','windeye',330,167,1,[[0,24,-11],[1,24,11]]],['Middle English','windowe','window','shutter',560,167,2,[[2,46,0]]],['English today','window','window','window',780,167,3,[[3,46,0]]]]},
    penguin:{title:'penguin',notes:['Two possible beginnings. Neither is proven, so both stay on the page.','The wide stream is the likelier source, Welsh pen gwyn. The thin dashed one, Latin pinguis, is considered less likely. The first known use in English is from 1578.'],
      nodes:[['Welsh','pen gwyn','white head','whitehead',150,84,0],['Latin','pinguis','fat','fat',150,250,0],['English, 1578','penguin','penguin','penguin',680,167,1,[[0,42,-10,'likely'],[1,9,24,'doubtful']]]]},
    muscle:{title:'muscle',notes:['Latin mus meant mouse. The ending -culus made things small.','A musculus was a little mouse. Romans saw one moving under the skin of an arm.','English kept the word and lost the mouse.'],
      nodes:[['Latin','mus','mouse','mouse',110,84,0],['Latin ending','-culus','small','small',110,250,0],['Latin','musculus','little mouse','mouse',430,167,1,[[0,32,-7],[1,14,16]]],['English today','muscle','muscle','arm',750,167,2,[[2,46,0]]]]}};
  const stream=(a,b,w,dy,kind)=>{const [x1,y1,x2,y2]=[a[4],a[5],b[4],b[5]+dy],m=(x1+x2)/2,d=`M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;return `<path class="stream ${kind||''}" data-step="${b[6]}" pathLength="1" d="${d}" stroke-width="${w}"/>${kind==='doubtful'?'':[-.22,.2].map((side,i)=>`<path class="flow" data-step="${b[6]}" d="${d}" transform="translate(${i*-22} ${w*side})"/>`).join('')}`;};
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
        stage.innerHTML=settings.view==='river'?`<svg viewBox="0 0 870 346" role="img" aria-label="Origins of the word ${word.title}, described in the list below">${word.nodes.flatMap(n=>(n[7]||[]).map(([from,w,dy,kind])=>stream(word.nodes[from],n,w,dy,kind))).join('')}${word.nodes.map(([lang,text,meaning,pic,x,y,step])=>`<g class="derive-node" data-step="${step}" transform="translate(${x} ${y})"><circle r="39"/><g>${pictures[pic]}</g><text class="derive-lang" y="-49">${lang}</text><text class="derive-word" y="60">${text}</text>${meaning===text?'':`<text class="derive-mean" y="77">“${meaning}”</text>`}</g>`).join('')}</svg>`
          :`<div class="derive-boxes">${word.nodes.map(([lang,text,meaning,,,,step],i)=>`${i?`<b data-step="${step}">${step===0?(settings.word==='penguin'?'or':'+'):'→'}</b>`:''}<div data-step="${step}"><small>${lang}</small><strong>${text}</strong><span>“${meaning}”</span></div>`).join('')}</div>`;
        root.querySelector('[data-history]').innerHTML=word.notes.map(n=>`<li>${n}</li>`).join('');}
      stage.querySelectorAll('[data-step]').forEach(el=>el.classList.toggle('future',Number(el.dataset.step)>settings.step));
      say(root,word.notes[settings.step]+(settings.view==='boxes'?' Boxes are quicker to scan, but every link looks equally certain.':''));
    });
  };

  /* ---------- Inline spoiler ---------- */
  const secrets=[[3,'the grove repeats a voice from somewhere else'],[6,'the captain sank the ship himself'],[8,'the blue lamp was a warning, and Ada lit it'],[8,'Sails away']];
  demos['inline-spoiler']=root=>{
    const settings={read:4,mask:'bar'};let manual={};
    root.innerHTML=frame({title:'Read without finding out.',lead:'Press a hidden phrase to reveal it, or tell the page how far you have read.',className:'spoiler-demo',
      controls:range('read','Read up to chapter',0,8,4)+segments('mask','Hide with',[['bar','Bar'],['blur','Blur'],['label','Label']],'bar'),
      body:`<article class="spoiler-page"><p class="eyebrow">Character</p><h3>Ada of Lanternhead</h3><p>Ada keeps the lamp at the edge of the Salt Road. In the Whispering Grove it turns out that <span data-secret="0"></span>. The wreck of the Marguerite looks like the work of a storm, but <span data-secret="1"></span>. By the end it is clear that <span data-secret="2"></span>.</p><p>Saltmarket knows Ada as a quiet customer who always pays in lamp oil.</p><aside class="spoiler-facts"><i>${portrait(0).svg}</i><dl><div><dt>Home</dt><dd>Lanternhead</dd></div><div><dt>Work</dt><dd>Lamp keeper</dd></div><div><dt>First seen</dt><dd>Chapter 1</dd></div><div><dt>Fate</dt><dd><span data-secret="3"></span></dd></div></dl></aside></article>${reading}`,
      foot:'Hidden phrases are also hidden from screen readers until they are opened. Original sample text.'});
    function draw(){
      let open=0;
      root.querySelectorAll('[data-secret]').forEach(el=>{
        const i=Number(el.dataset.secret),[chapter,text]=secrets[i],on=manual[i]??chapter<=settings.read;open+=on;
        el.className='spoiler '+(on?'open':settings.mask);el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-expanded',String(on));
        el.setAttribute('aria-label',on?text+'. Hide this again':`Hidden: spoiler for chapter ${chapter}. Show it`);
        el.innerHTML=!on&&settings.mask==='label'?`Chapter ${chapter} spoiler`:`<span aria-hidden="true">${text}</span>`;
      });
      say(root,open===secrets.length?'Everything is open. Someone who has finished the book never has to press anything.':settings.mask==='blur'?'Blur looks light, but short words can sometimes be guessed from their shape.':settings.mask==='label'?'The label says what kind of spoiler this is, so people can decide before they press.':`${secrets.length-open} of ${secrets.length} phrases are hidden. The bar keeps the length of the sentence but does not say what it protects.`);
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
    const settings={scale:'true',labels:'all'};let at=3;
    const spots={true:dates.map(([y])=>(y-1868)/151*100),even:[0,25,50,75,100],broken:[0,16,32,66,100]};
    root.innerHTML=frame({title:'Five dates in 151 years.',lead:'Change the scale and see what happens to the long silence in the middle.',className:'sparse-demo',
      controls:segments('scale','Scale',[['true','True to time'],['broken','Marked breaks'],['even','Evenly spaced']],'true')+segments('labels','Labels',[['all','All dates'],['one','Selected date']],'all'),
      body:`<div class="wide-scroll"><div class="sparse-stage"><div class="sparse-line"></div><span class="sparse-break" style="left:49%"></span><span class="sparse-break" style="left:83%"></span>${dates.map(([year,title],i)=>`<button type="button" class="sparse-point" data-date="${i}" aria-label="${year}: ${title}"><i></i><span>${year}</span></button>`).join('')}${dates.slice(1).map(([year],i)=>`<span class="sparse-gap" data-gap="${i}">${year-dates[i][0]}</span>`).join('')}</div></div><div class="sparse-card"><button type="button" class="demo-action" data-go="-1">Earlier</button><div aria-live="polite"><h3></h3><p></p></div><button type="button" class="demo-action" data-go="1">Later</button></div>${reading}`,
      foot:'Earlier and Later reach every date, even where points sit close together. Invented lighthouse.'});
    const demo=root.querySelector('.sparse-demo');
    function draw(){
      demo.dataset.scale=settings.scale;demo.dataset.labels=settings.labels;
      root.querySelectorAll('[data-date]').forEach(el=>{const i=Number(el.dataset.date);el.style.left=spots[settings.scale][i]+'%';el.setAttribute('aria-pressed',String(i===at));el.classList.toggle('low',i%2===1);});
      const spot=spots[settings.scale];root.querySelectorAll('[data-gap]').forEach(el=>{const i=Number(el.dataset.gap),wide=spot[i+1]-spot[i];el.style.left=spot[i]+'%';el.style.width=wide+'%';el.textContent=dates[i+1][0]-dates[i][0]+(wide>10?' years':' yrs');});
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
