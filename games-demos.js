/* Demonstrations for Trace-and-time mini game, Lockpicking mini game, Mini games, and Types of gameplay. Entries are in games-content.js. All playable art is original. */
(() => {
  const {demos,sketches,frame,segments,bind}=window.DesignpediaPatternDemos;
  const clamp=(value,low,high)=>Math.min(high,Math.max(low,value));
  /* Runs step(seconds) every frame until it returns false, stop() is called, or the page changes. */
  function loop(root,step){
    let last=performance.now(),running=true;
    const tick=now=>{if(!running||!root.isConnected)return;const seconds=clamp((now-last)/1000,0,.05);last=now;if(step(seconds)===false){running=false;return;}requestAnimationFrame(tick);};
    requestAnimationFrame(tick);
    return ()=>{running=false;};
  }

  /* Buttons beside a source clip jump to the moment they describe. */
  function clipParts(root){
    const video=root.querySelector('.clip-parts video'),buttons=root.querySelectorAll('[data-seek]');
    buttons.forEach(button=>button.addEventListener('click',()=>{video.pause();video.currentTime=Number(button.dataset.seek);buttons.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));}));
  }

  /* ---------- Trace and time ---------- */
  const runes={
    loop:['Loop','M80 84C160 14 338 58 320 178C304 284 148 276 148 178C148 96 262 92 262 172C262 262 176 316 72 300'],
    crown:['Crown','M52 286L98 82L158 236L200 54L242 236L302 82L348 286'],
    wave:['Wave','M48 216C84 34 158 34 194 176S304 330 350 118']
  };
  const nodeAt=[.2,.42,.62,.9];
  const parts=[
    [.2,'The whole path','You see the full shape and every prompt before you start, so you can plan.'],
    [1.7,'Marker and cursor','The bright marker follows the small diamond, which is the player’s mouse.'],
    [2.4,'Prompt','Each point shows the key to press. A good press bursts and speeds you up.'],
    [5.6,'Chaser','The red trail sets off late and follows the same path.'],
    [8.4,'Emblem','The badge fills from the bottom to show how far you have come.'],
    [12.6,'Reward','The path disappears and the finished emblem burns in the centre.']
  ];
  demos['trace-and-time']=(root,{announce})=>{
    const settings={rune:'loop',steer:'pointer',prompts:'on',chaser:'steady'};
    root.innerHTML=frame({title:'Learn a made-up spell.',lead:'Lead the marker along the rune with your mouse. Press Space or click when it reaches a ring.',className:'trace-demo',
      controls:segments('rune','Rune',Object.entries(runes).map(([id,[name]])=>[id,name]),'loop')+segments('steer','Steering',[['pointer','Mouse'],['auto','Automatic']],'pointer')+segments('prompts','Prompts',[['on','On'],['off','Off']],'on')+segments('chaser','Red trail',[['none','None'],['steady','Steady'],['fast','Fast']],'steady'),
      body:`<div class="trace-layout"><div class="trace-stage" tabindex="0" role="application" aria-label="Rune tracing game. Press Space when the marker reaches a ring."><svg viewBox="0 0 400 400" aria-hidden="true">
        <defs><filter id="trace-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter><clipPath id="trace-fill"><rect data-fill x="160" y="390" width="80" height="0"/></clipPath></defs>
        <path data-line="rail" class="rail"/><path data-line="core" class="core"/><path data-line="done" class="done"/><path data-line="burn" class="burn"/><path data-line="flame" class="flame" filter="url(#trace-glow)"/>
        <g data-nodes></g><g class="emblem"><path d="M200 326L232 358L200 390L168 358Z" class="emblem-back"/><path d="M200 326L232 358L200 390L168 358Z" class="emblem-fill" clip-path="url(#trace-fill)"/><path d="M200 326L232 358L200 390L168 358Z" class="emblem-edge"/><path d="M200 340L205 353L218 358L205 363L200 376L195 363L182 358L195 353Z" class="emblem-star"/></g>
        <g data-marker class="marker"><circle r="17" class="halo" filter="url(#trace-glow)"/><circle r="9"/></g><path data-cursor class="cursor" d="M0 -7L7 0L0 7L-7 0Z"/></svg>
        <div class="trace-cover"><button type="button" class="demo-action trace-start">Start</button></div></div>
        <div class="trace-side"><p class="trace-result" data-result aria-live="polite"></p><button type="button" class="demo-action trace-press">Press now</button><dl class="trace-score"><div><dt>Prompts hit</dt><dd data-hits>0 of 4</dd></div><div><dt>Lead over the trail</dt><dd data-lead>–</dd></div></dl><p class="pattern-reading" data-reading></p></div></div>
        <h3 class="game-heading">The original, taken apart</h3><div class="clip-parts"><figure><video muted playsinline controls preload="metadata" poster="assets/games/spell-tracing.jpg" src="assets/games/spell-tracing.mp4" width="560" height="664" aria-label="A gold circle with a vertical line. A blue marker travels around it, lighting each point, while a red trail follows and an emblem below fills up."></video><figcaption>Source: Hogwarts Legacy (Avalanche Software, published by Warner Bros. Games), the spell Alohomora on PC. Recorded by the owner of this site, December 2026. Sound removed.</figcaption></figure><ol>${parts.map(([time,name,text])=>`<li><button type="button" data-seek="${time}"><strong>${name}</strong><span>${text}</span></button></li>`).join('')}</ol></div>`,
      foot:'The runes and the playable game are original to Designpedia. Speeds are invented, not measured from Hogwarts Legacy.'});
    const $=selector=>root.querySelector(selector);
    const stage=$('.trace-stage'),svg=$('.trace-stage svg'),line=name=>$(`[data-line="${name}"]`);
    let length=0,game=null,stop=()=>{},pointer=null;
    const at=s=>line('core').getPointAtLength(s);
    const dash=(path,from,to)=>{path.style.strokeDasharray=`0 ${from} ${Math.max(0,to-from)} ${length+10}`;path.style.visibility=to>from?'visible':'hidden';};
    function paint(){
      const s=game?game.s:0,chase=game?game.chase:0,spot=at(s);
      dash(line('done'),0,s);dash(line('burn'),0,chase);dash(line('flame'),Math.max(0,chase-46),chase);
      $('[data-marker]').setAttribute('transform',`translate(${spot.x} ${spot.y})`);
      $('[data-marker]').dataset.boost=String(Boolean(game&&game.boost>0));
      const height=64*s/length;$('[data-fill]').setAttribute('y',390-height);$('[data-fill]').setAttribute('height',height);
      root.querySelectorAll('[data-node]').forEach((node,i)=>{node.dataset.state=game?game.nodes[i]:'wait';});
      $('[data-cursor]').style.visibility=pointer&&settings.steer==='pointer'?'visible':'hidden';if(pointer)$('[data-cursor]').setAttribute('transform',`translate(${pointer.x} ${pointer.y})`);
      $('[data-hits]').textContent=settings.prompts==='on'?`${game?game.nodes.filter(n=>n==='hit').length:0} of 4`:'Off';
      $('[data-lead]').textContent=settings.chaser==='none'?'No trail':game&&chase>0?`${Math.max(0,Math.round((s-chase)/length*100))}% of the path`:'–';
    }
    function reset(message='Ready when you are.'){
      stop();game=null;stage.dataset.state='ready';$('.trace-cover').hidden=false;$('.trace-start').textContent='Start';
      ['rail','core','done','burn','flame'].forEach(name=>line(name).setAttribute('d',runes[settings.rune][1]));length=line('core').getTotalLength();
      $('[data-nodes]').innerHTML=settings.prompts==='on'?nodeAt.map(part=>{const p=at(part*length);return `<g data-node data-state="wait" transform="translate(${p.x} ${p.y})"><circle r="15"/><path d="M-6 -2V3H6V-2"/></g>`;}).join(''):'';
      $('[data-result]').textContent=message;paint();
    }
    function finish(won){
      stage.dataset.state=won?'won':'lost';$('.trace-cover').hidden=false;$('.trace-start').textContent='Try again';
      const hits=game.nodes.filter(n=>n==='hit').length,message=won?`Learned in ${game.time.toFixed(1)} seconds${settings.prompts==='on'?`, with ${hits} of 4 prompts`:''}.`:'The red trail caught you. Nothing is lost, so try again.';
      $('[data-result]').textContent=message;announce?.(message);
    }
    function target(){
      if(settings.steer==='auto')return length;
      if(!pointer)return game.s;
      let best=game.s,near=Infinity;
      for(let s=game.s;s<=Math.min(length,game.s+120);s+=4){const p=at(s),d=Math.hypot(p.x-pointer.x,p.y-pointer.y);if(d<near){near=d;best=s;}}
      const end=at(length);if(length-game.s<120&&Math.hypot(end.x-pointer.x,end.y-pointer.y)<=near+4)best=length;
      return near<70?best:game.s;
    }
    function start(){
      reset('');game={s:0,chase:0,time:0,boost:0,slow:0,nodes:nodeAt.map(()=>'wait')};stage.dataset.state='playing';$('.trace-cover').hidden=true;stage.focus({preventScroll:true});
      $('[data-result]').textContent=settings.steer==='auto'?'The marker moves by itself. Press at each ring.':'Keep the pointer a little ahead of the marker.';
      const pace=length/9,chasePace={none:0,steady:length/10.5,fast:length/7.6}[settings.chaser];
      stop=loop(root,seconds=>{
        game.time+=seconds;game.boost=Math.max(0,game.boost-seconds);game.slow=Math.max(0,game.slow-seconds);
        game.s=Math.min(Math.max(game.s,target()),game.s+pace*(game.boost?1.65:game.slow?.45:1)*seconds);
        if(game.time>2.2)game.chase+=chasePace*seconds;
        if(settings.prompts==='on')nodeAt.forEach((part,i)=>{const gap=game.s-part*length;if(['hit','miss'].includes(game.nodes[i]))return;if(gap>24){game.nodes[i]='miss';game.slow=.7;}else game.nodes[i]=gap>-24?'now':'wait';});
        paint();
        if(chasePace&&game.chase>=game.s&&game.time>2.2){finish(false);return false;}
        if(game.s>=length-.5){finish(true);return false;}
      });
    }
    function press(){
      if(stage.dataset.state!=='playing'||settings.prompts!=='on')return;
      const i=game.nodes.indexOf('now');if(i<0){game.slow=.35;return;}
      game.nodes[i]='hit';game.boost=1.1;game.slow=0;paint();
    }
    const locate=event=>{const box=svg.getBoundingClientRect();pointer={x:(event.clientX-box.left)*400/box.width,y:(event.clientY-box.top)*400/box.height};if(stage.dataset.state!=='playing')paint();};
    stage.addEventListener('pointermove',locate);
    stage.addEventListener('pointerdown',event=>{locate(event);if(stage.dataset.state==='playing'){event.preventDefault();press();}});
    stage.addEventListener('keydown',event=>{if(event.key===' '&&stage.dataset.state==='playing'){event.preventDefault();if(!event.repeat)press();}});
    $('.trace-start').addEventListener('click',start);$('.trace-press').addEventListener('click',()=>{press();stage.focus({preventScroll:true});});
    clipParts(root);
    bind(root,settings,()=>{
      reset();$('.trace-press').hidden=settings.prompts==='off';
      const {prompts,chaser}=settings;
      $('[data-reading]').textContent=prompts==='off'&&chaser==='none'?'Only steering is left. It is calm, and close to a drawing exercise.':prompts==='off'?'Steering and a chaser: a race, with nothing to do except keep moving.':chaser==='none'?'Steering and timing: satisfying, but nothing happens if you are slow.':chaser==='fast'?'Now the boosts matter. Without good presses, the trail will catch you.':'All three parts together. Watch the ring ahead and the trail behind.';
    });
  };

  /* ---------- Lockpicking ---------- */
  const lockParts=[
    [0,'Two empty dials','The outer dial takes the green spark, the inner dial the red one. The keys are always on screen.'],
    [7.6,'Sparks seated','Each spark drops into a slot. From now on, moving a spark turns its whole dial.'],
    [21,'First gear answers','The green gear glows and turns. That dial is right, so half the problem is solved.'],
    [60,'Second gear answers','The red gear in the middle turns by itself once the inner dial is right.'],
    [65.5,'Hold both','Both gears run together for about two seconds before the lock gives in.'],
    [68.3,'Bolt slides back','A flash, a released catch, and the bolt moves out of the way.']
  ];
  const gear=(teeth,inner,outer)=>{let d='';for(let i=0;i<teeth*4;i++){const a=Math.PI*2*(i-.5)/(teeth*4),r=i%4<2?outer:inner;d+=`${i?'L':'M'}${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`;}return `<path d="${d}Z"/><circle r="${inner*.55}" class="gear-hole"/><path class="gear-mark" d="M0 ${-inner*.5}V${-inner*.9}"/>`;};
  const slots=(count,radius,size)=>Array.from({length:count},(_,i)=>`<circle cy="${-radius}" r="${size}" transform="rotate(${i*360/count})"/>`).join('');
  const lockWays=[
    ['Find the spot','Skyrim','Turn the pick, test it, and feel how far the lock gives. A wrong spot strains the pick.','<path d="M30 78A70 70 0 0 1 170 78" fill="none" stroke="#c9cdf0" stroke-width="12"/><path d="M122 12A70 70 0 0 1 148 28" fill="none" stroke="#4fbf8b" stroke-width="12"/><circle cx="100" cy="82" r="20" fill="#5d63d8"/><path d="M100 82L133 24" stroke="#20233a" stroke-width="6" stroke-linecap="round"/>'],
    ['Time each pin','Oblivion','Push a pin up and set it at the top. A miss breaks the pick and drops the pins.','<g fill="#c9cdf0"><rect x="30" y="14" width="20" height="44"/><rect x="60" y="14" width="20" height="44"/><rect x="120" y="14" width="20" height="60"/><rect x="150" y="14" width="20" height="60"/></g><rect x="90" y="14" width="20" height="34" fill="#4fbf8b"/><path d="M22 14H178" stroke="#5d63d8" stroke-width="6"/><path d="M178 96H100V58" fill="none" stroke="#20233a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'],
    ['Learn the order','Risen','Set the pins in the right order. This is a memory game in disguise.','<g fill="#c9cdf0"><rect x="24" y="30" width="30" height="50" rx="6"/><rect x="146" y="30" width="30" height="50" rx="6"/></g><g fill="#4fbf8b"><rect x="65" y="16" width="30" height="50" rx="6"/><rect x="105" y="16" width="30" height="50" rx="6"/></g><g fill="#20233a" font-size="19" font-weight="700" text-anchor="middle"><text x="39" y="62">3</text><text x="80" y="48">1</text><text x="120" y="48">2</text><text x="161" y="62">4</text></g>'],
    ['Match the shape','Hillsfar','Fit the right picks to the lock before time runs out. A wrong pick breaks.','<path d="M28 20H172V56H140L128 40L116 56H88V38H66V56H28Z" fill="#5d63d8"/><path d="M116 92V76L128 60L140 76V92Z" fill="#4fbf8b"/><path d="M66 92V74H88V92Z" fill="#ffb05c"/>'],
    ['Check the skill','World of Warcraft','There is no game. A high enough skill opens the lock.','<rect x="66" y="46" width="68" height="50" rx="9" fill="#5d63d8"/><path d="M80 46V32A20 20 0 0 1 120 32" fill="none" stroke="#20233a" stroke-width="8" stroke-linecap="round"/><path d="M86 71L97 82L116 60" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>']
  ];
  demos.lockpicking=(root,{announce})=>{
    const settings={steps:'8',clue:'gear'};
    root.innerHTML=frame({title:'Open the lock.',lead:'Drag a dial, or click the lock and use Q and E for green, A and D for red. Find where each gear starts to turn, then keep both there.',className:'trace-demo lock-demo',
      controls:segments('steps','Positions per dial',[['8','8'],['24','24']],'8')+segments('clue','Clue',[['gear','Gear turns'],['warm','Warmer, colder'],['none','None']],'gear'),
      body:`<div class="trace-layout" data-lock><div class="trace-stage lock-stage" tabindex="0" role="application" aria-label="A lock with two dials. Q and E turn the outer green dial. A and D turn the inner red dial."><svg viewBox="0 0 480 360" aria-hidden="true">
        <rect x="14" y="14" width="452" height="332" rx="22" class="lock-plate"/><g class="lock-screws"><circle cx="36" cy="36" r="6"/><circle cx="444" cy="36" r="6"/><circle cx="36" cy="324" r="6"/><circle cx="444" cy="324" r="6"/></g>
        <circle cx="194" cy="180" r="152" class="lock-well"/>
        <g transform="translate(194 180)"><g data-dial="green" class="dial green"><circle r="144"/><g data-slots></g><circle cy="-118" r="19" class="seat"/><path class="spark" d="M0 -134L11 -118L0 -102L-11 -118Z"/></g>
        <g data-dial="red" class="dial red"><circle r="92"/><g data-slots></g><circle cy="-70" r="16" class="seat"/><circle cy="-70" r="8" class="spark"/></g><circle r="46" class="lock-well"/><g data-gear="red" class="gear red">${gear(10,25,34)}</g></g>
        <rect x="374" y="52" width="66" height="162" rx="10" class="lock-well"/><g data-bolt class="bolt"><rect x="384" y="62" width="46" height="142" rx="8"/><path d="M396 84H418M396 98H418"/></g><path d="M366 40H448V74H366Z" class="lock-cap"/>
        <g transform="translate(402 276)"><circle r="50" class="lock-well"/><g data-gear="green" class="gear green">${gear(12,31,41)}</g></g></svg></div>
        <div class="trace-side"><p class="trace-result" data-result aria-live="polite"></p><div class="lock-keys"><span>Green, outer</span><button type="button" data-turn="green" data-by="-1" aria-label="Turn green dial left"><kbd>Q</kbd></button><button type="button" data-turn="green" data-by="1" aria-label="Turn green dial right"><kbd>E</kbd></button><span>Red, inner</span><button type="button" data-turn="red" data-by="-1" aria-label="Turn red dial left"><kbd>A</kbd></button><button type="button" data-turn="red" data-by="1" aria-label="Turn red dial right"><kbd>D</kbd></button></div>
        <dl class="trace-score"><div><dt>Green gear</dt><dd data-clue="green"></dd></div><div><dt>Red gear</dt><dd data-clue="red"></dd></div><div><dt>Turns used</dt><dd data-turns>0</dd></div></dl><button type="button" class="demo-action trace-press lock-new">New lock</button><p class="pattern-reading" data-reading></p></div></div>
        <h3 class="game-heading">The original, taken apart</h3><div class="clip-parts clip-wide"><figure><video playsinline controls preload="metadata" poster="assets/games/lock-dials.jpg" src="assets/games/lock-dials.mp4" width="960" height="600" aria-label="A mechanical lock with two rings. The player turns each ring until a gear beside it spins, then the bolt slides away."></video><figcaption>Source: Hogwarts Legacy (Avalanche Software, published by Warner Bros. Games), opening a door with Alohomora on PC. Recorded by the owner of this site, December 2026. With sound.</figcaption></figure><ol>${lockParts.map(([time,name,text])=>`<li><button type="button" data-seek="${time}"><strong>${name}</strong><span>${text}</span></button></li>`).join('')}</ol></div>
        <h3 class="game-heading">Five ways games open a lock</h3><ul class="setup-list lock-ways">${lockWays.map(([name,game,text,art])=>`<li><svg viewBox="0 0 200 108" aria-hidden="true">${art}</svg><div><h4>${name}</h4><p>${text}</p><p class="setup-example">${game}</p></div></li>`).join('')}</ul>`,
      foot:'The playable lock and all drawings are original to Designpedia. The warmer and colder clue is an addition, not part of Hogwarts Legacy.'});
    const $=selector=>root.querySelector(selector),names=['green','red'],holdTime=1.6,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stage=$('.lock-stage'),svg=$('.lock-stage svg');let lock,stop=()=>{};
    const count=()=>Number(settings.steps);
    const distance=name=>{const n=count(),gap=Math.abs(((lock[name].at-lock[name].goal)%n+n)%n);return Math.min(gap,n-gap);};
    const say=(text,loud)=>{$('[data-result]').textContent=text;if(loud)announce?.(text);};
    function clue(name){
      const off=distance(name);
      if(lock.open)return 'Turning';
      if(settings.clue==='none')return 'Hidden';
      if(!off)return 'Turning';
      return settings.clue==='gear'?'Still':off/count()<=.13?'Hot':off/count()<=.26?'Warm':'Cold';
    }
    function update(){
      names.forEach(name=>{$(`[data-clue="${name}"]`).textContent=clue(name);$(`[data-gear="${name}"]`).dataset.on=String(clue(name)==='Turning');$(`[data-dial="${name}"]`).dataset.at=lock[name].at;});
      $('[data-turns]').textContent=lock.turns;
    }
    function turn(name,by){
      if(lock.open||!by)return;
      lock[name].at+=by;lock.turns+=Math.abs(by);lock.held=0;
      const right=names.filter(n=>!distance(n));
      if(settings.clue!=='none')say(right.length===2?'Both gears turn. Keep still.':right.length?`The ${right[0]} gear turns. Leave that dial and find the other.`:'Keep turning until a gear moves.');
      update();
    }
    function fresh(){
      stop();const n=count(),far=()=>Math.ceil(n/4)+Math.floor(Math.random()*(n/2));
      lock={turns:0,held:0,open:false,slide:0,green:{at:0,shown:0,spin:0,goal:far()},red:{at:0,shown:0,spin:0,goal:far()}};
      stage.dataset.state='playing';stage.dataset.green=lock.green.goal;stage.dataset.red=lock.red.goal;
      root.querySelectorAll('[data-slots]').forEach((group,i)=>{group.innerHTML=slots(n,[118,70][i],n===8?[7,6][i]:[4,3][i]);});
      say(settings.clue==='none'?'No clues this time. Leave each guess for a moment.':'Keep turning until a gear moves.');update();
      stop=loop(root,seconds=>{
        names.forEach(name=>{
          const part=lock[name],goal=part.at*360/count(),state=clue(name);
          part.shown=calm?goal:part.shown+(goal-part.shown)*Math.min(1,seconds*14);
          if(state==='Turning'&&!calm)part.spin+=seconds*150;
          const shake=calm||!['Hot','Warm'].includes(state)?0:Math.sin(performance.now()/(state==='Hot'?35:90))*(state==='Hot'?7:3);
          $(`[data-dial="${name}"]`).setAttribute('transform',`rotate(${part.shown.toFixed(2)})`);$(`[data-gear="${name}"]`).setAttribute('transform',`rotate(${(part.spin+shake).toFixed(2)})`);
        });
        if(!lock.open&&names.every(name=>!distance(name))){lock.held+=seconds;if(lock.held>=holdTime){lock.open=true;stage.dataset.state='won';say(`Open, after ${lock.turns} turns.`,true);update();}}
        if(lock.open)lock.slide=calm?1:Math.min(1,lock.slide+seconds*1.6);
        $('[data-bolt]').setAttribute('transform',`translate(0 ${-132*lock.slide})`);
      });
    }
    let drag=null;
    const locate=event=>{const box=svg.getBoundingClientRect(),x=(event.clientX-box.left)*480/box.width-194,y=(event.clientY-box.top)*360/box.height-180;return {far:Math.hypot(x,y),angle:Math.atan2(x,-y)*180/Math.PI};};
    stage.addEventListener('pointerdown',event=>{const spot=locate(event);if(spot.far>152||spot.far<34)return;drag={name:spot.far>93?'green':'red',angle:spot.angle,rest:0};stage.setPointerCapture(event.pointerId);});
    stage.addEventListener('pointermove',event=>{
      if(!drag)return;const angle=locate(event).angle;let change=angle-drag.angle;if(change>180)change-=360;if(change<-180)change+=360;
      drag.angle=angle;drag.rest+=change;const step=360/count(),by=Math.round(drag.rest/step);if(by){drag.rest-=by*step;turn(drag.name,by);}
    });
    ['pointerup','pointercancel'].forEach(type=>stage.addEventListener(type,()=>{drag=null;}));
    $('[data-lock]').addEventListener('keydown',event=>{const key={q:['green',-1],e:['green',1],a:['red',-1],d:['red',1]}[event.key.toLowerCase()];if(!key||event.ctrlKey||event.metaKey||event.altKey)return;event.preventDefault();turn(...key);});
    root.querySelectorAll('[data-turn]').forEach(button=>button.addEventListener('click',()=>turn(button.dataset.turn,Number(button.dataset.by))));
    $('.lock-new').addEventListener('click',()=>{fresh();stage.focus({preventScroll:true});});
    clipParts(root);
    bind(root,settings,()=>{
      fresh();
      $('[data-reading]').textContent=settings.clue==='none'?`Without a clue there are ${count()**2} combinations to try. This is guessing, not a puzzle.`:settings.clue==='warm'?'Now every turn tells you something, even a wrong one. You can home in instead of trying each place.':settings.steps==='24'?'More positions add searching, not thinking. Try the warmer and colder clue here.':'Each dial answers on its own, so two small searches replace one large one.';
    });
  };

  /* ---------- Mini games ---------- */
  const arena=(label,inner)=>`<svg viewBox="0 0 400 240" role="img" aria-label="${label}">${inner}</svg>`;
  /* Each game receives the stage and done(message). It returns press(), release(), point(x,y), move(direction) and stop() as needed. */
  const games={
    timing:{name:'Timing',skill:'Act at one exact moment.',how:'Stop the needle inside the light zone. Three tries, and the zone shrinks.',seen:'Common in fishing, golf swings, and lock picking.',play(stage,done){
      const zones=[70,46,26];let round=0,hits=0,time=0,pause=0;
      stage.innerHTML=arena('A bar with a moving needle','<rect x="40" y="96" width="320" height="48" rx="10" fill="#353b66"/><rect data-zone y="96" height="48" rx="6" fill="#ffd76a"/><path data-needle d="M0 82V158" stroke="#fff" stroke-width="5" stroke-linecap="round"/><text data-note x="200" y="200" class="arena-text"></text>');
      const zone=stage.querySelector('[data-zone]'),needle=stage.querySelector('[data-needle]'),note=stage.querySelector('[data-note]');let left=0,x=40;
      const place=()=>{left=[220,90,250][round];zone.setAttribute('x',left);zone.setAttribute('width',zones[round]);};place();
      const stop=loop(stage,s=>{if(pause>0){pause-=s;if(pause<=0){round++;if(round===3){done(`${hits} of 3 stopped in the zone.`);return false;}note.textContent='';place();}return;}time+=s*(1+round*.25);x=200+160*Math.sin(time*2.4);needle.setAttribute('transform',`translate(${x} 0)`);});
      return {stop,press(){if(pause>0)return;const good=x>=left&&x<=left+zones[round];if(good)hits++;note.textContent=good?'In the zone':'Missed';pause=.8;}};
    }},
    mash:{name:'Mash',skill:'Press as fast as you can.',how:'Fill the balloon before five seconds run out.',seen:'In Super Mario Party’s Trike Harder, players pedal by circling the controller instead.',play(stage,done,{hold}){
      let air=.12,time=5,held=false;
      stage.innerHTML=arena('A balloon that grows as you press','<path d="M200 214V232" stroke="#c9cdf0" stroke-width="3"/><g data-balloon><ellipse rx="86" ry="96" fill="#ff7d6b"/><ellipse cx="-30" cy="-36" rx="14" ry="22" fill="#fff" opacity=".45" transform="rotate(24 -30 -36)"/></g><ellipse cx="200" cy="112" rx="86" ry="96" fill="none" stroke="#fff" stroke-dasharray="5 7" opacity=".6"/><rect x="24" y="20" width="10" height="200" rx="5" fill="#353b66"/><rect data-clock x="24" width="10" rx="5" fill="#ffd76a"/>');
      const stop=loop(stage,s=>{time-=s;air=clamp(air+(hold?(held?.3:-.12):-.16)*s,.08,1);stage.querySelector('[data-balloon]').setAttribute('transform',`translate(200 ${208-96*air}) scale(${air})`);const h=200*Math.max(0,time)/5;stage.querySelector('[data-clock]').setAttribute('y',220-h);stage.querySelector('[data-clock]').setAttribute('height',h);if(air>=1){done(`Full with ${time.toFixed(1)} seconds left.`);return false;}if(time<=0){done(`Time is up at ${Math.round(air*100)}% full.`);return false;}});
      return {stop,press(){if(hold)held=true;else air+=.055;},release(){held=false;}};
    }},
    memory:{name:'Memory',skill:'Hold a sequence in mind.',how:'Watch the pads light up, then repeat the order. It grows from three to five.',seen:'The same idea as repeating a melody or a code.',play(stage,done){
      const pads=[['circle','#ff8a7a','<circle cx="30" cy="30" r="20"/>'],['square','#7fb4ff','<rect x="11" y="11" width="38" height="38" rx="4"/>'],['triangle','#ffd76a','<path d="M30 8L53 50H7Z"/>'],['star','#7bdcae','<path d="M30 6L37 23L55 24L41 36L46 54L30 44L14 54L19 36L5 24L23 23Z"/>']];
      let order=[],step=0,open=false,ended=false;const timers=[];
      stage.innerHTML=`<div class="memory-pads">${pads.map(([name,colour,art],i)=>`<button type="button" data-pad="${i}" aria-label="${name}" style="--pad:${colour}"><svg viewBox="0 0 60 60" aria-hidden="true">${art}</svg></button>`).join('')}</div><p class="arena-note" data-note role="status"></p>`;
      const note=stage.querySelector('[data-note]'),later=(fn,ms)=>timers.push(setTimeout(()=>{if(!ended&&stage.isConnected)fn();},ms));
      const light=i=>{const pad=stage.querySelector(`[data-pad="${i}"]`);pad.classList.add('lit');later(()=>pad.classList.remove('lit'),380);};
      function show(size){open=false;step=0;note.textContent='Watch';order=Array.from({length:size},()=>Math.floor(Math.random()*4));stage.dataset.order=order.join('');order.forEach((i,n)=>later(()=>light(i),500+n*620));later(()=>{open=true;note.textContent='Your turn';stage.dataset.open=String(size);},500+size*620);}
      stage.querySelectorAll('[data-pad]').forEach(pad=>pad.addEventListener('click',()=>{if(!open||ended)return;const i=Number(pad.dataset.pad);light(i);if(i!==order[step]){ended=true;done(`You remembered ${order.length-1>2?order.length-1:step} in a row.`);return;}step++;if(step===order.length){if(order.length===5){ended=true;done('All five, in order.');}else{open=false;note.textContent='Right';later(()=>show(order.length+1),700);}}}));
      show(3);
      return {stop(){ended=true;timers.forEach(clearTimeout);}};
    }},
    rhythm:{name:'Rhythm',skill:'Keep a steady beat.',how:'Press each time the outer ring meets the circle. The beat is shown, not played.',seen:'In Super Mario Party’s Time to Shine, players strike the shown pose on the beat.',play(stage,done){
      const beat=.75,count=8;let time=-beat,score=0;const used=new Set();
      stage.innerHTML=arena('A ring closing in on a circle with every beat',`<circle cx="200" cy="106" r="38" fill="#8f97ff"/><circle data-ring cx="200" cy="106" fill="none" stroke="#fff" stroke-width="5"/><text data-note x="200" y="112" class="arena-text"></text><g>${Array.from({length:count},(_,i)=>`<circle data-beat cx="${116+i*24}" cy="206" r="7" fill="#353b66"/>`).join('')}</g>`);
      const ring=stage.querySelector('[data-ring]'),note=stage.querySelector('[data-note]');
      const stop=loop(stage,s=>{time+=s;const phase=((time%beat)+beat)%beat/beat;ring.setAttribute('r',38+74*(1-phase));ring.setAttribute('opacity',.25+.75*phase);if(time>beat*count+.25){done(`${score} of ${count} on the beat.`);return false;}});
      return {stop,press(){const n=Math.round(time/beat),gap=Math.abs(time-n*beat);if(n<1||n>count||used.has(n))return;used.add(n);const good=gap<.13;if(good)score++;note.textContent=good?'Yes':time>n*beat?'Late':'Early';stage.querySelectorAll('[data-beat]')[n-1].setAttribute('fill',good?'#ffd76a':'#ff7d6b');}};
    }},
    catch:{name:'Catch',skill:'Move to the right place.',how:'Move the basket with your mouse or the arrow keys. Catch eight falling pears.',seen:'The mirror image of dodging, where you move away instead.',play(stage,done){
      const total=8;let x=200,time=0,caught=0,landed=0;const spots=Array.from({length:total},(_,i)=>50+((i*137+Math.floor(Math.random()*60))%300));
      stage.innerHTML=arena('Pears falling towards a basket',`<g fill="#c3e26b">${spots.map(()=>'<g data-pear visibility="hidden"><path d="M0 -14C8 -14 7 -4 12 4C17 14 9 20 0 20S-17 14 -12 4C-7 -4 -8 -14 0 -14Z"/><path d="M0 -14L4 -22" stroke="#8a5a34" stroke-width="3"/></g>').join('')}</g><g data-basket><path d="M-38 0H38L28 30H-28Z" fill="#e9a55b"/><path d="M-34 10H34M-31 20H31" stroke="#a96c2c" stroke-width="3"/></g>`);
      const pears=[...stage.querySelectorAll('[data-pear]')],basket=stage.querySelector('[data-basket]'),state=spots.map(()=>'wait');
      const stop=loop(stage,s=>{time+=s;basket.setAttribute('transform',`translate(${x} 200)`);pears.forEach((pear,i)=>{const y=-20+(time-.4-i*.85)*170;if(y<-20||state[i]==='gone')return;pear.setAttribute('visibility','visible');pear.setAttribute('transform',`translate(${spots[i]} ${y})`);if(y>192&&y<222&&Math.abs(spots[i]-x)<42){state[i]='gone';caught++;landed++;pear.setAttribute('visibility','hidden');}else if(y>250){state[i]='gone';landed++;}});if(landed===total){done(`${caught} of ${total} pears caught.`);return false;}});
      return {stop,point(px){x=clamp(px,38,362);},move(direction){x=clamp(x+direction*34,38,362);}};
    }},
    count:{name:'Count',skill:'Look carefully, fast.',how:'Birds appear for two seconds. How many were there?',seen:'A test of attention more than of quick hands.',play(stage,done){
      const n=7+Math.floor(Math.random()*6);let ended=false;
      const cells=Array.from({length:24},(_,i)=>i).sort(()=>Math.random()-.5).slice(0,n);
      stage.dataset.answer=n;
      stage.innerHTML=arena('A sky with birds',cells.map(c=>`<path d="M-15 -4Q-8 -14 0 -2Q8 -14 15 -4" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" transform="translate(${52+(c%6)*59} ${44+Math.floor(c/6)*50})"/>`).join(''));
      const timer=setTimeout(()=>{if(ended||!stage.isConnected)return;const low=n-1-Math.floor(Math.random()*3);stage.innerHTML=`<div class="count-choice"><p>How many birds?</p>${[0,1,2,3].map(i=>`<button type="button">${low+i}</button>`).join('')}</div>`;stage.querySelectorAll('.count-choice button').forEach(button=>button.addEventListener('click',()=>{if(ended)return;ended=true;done(Number(button.textContent)===n?`Right, there were ${n}.`:`There were ${n}, not ${button.textContent}.`);}));},2000);
      return {stop(){ended=true;clearTimeout(timer);}};
    }}
  };
  const dot=(x,y,colour,r=13)=>`<g transform="translate(${x} ${y})" fill="${colour}"><circle cy="${-r*.95}" r="${r*.62}"/><path d="M${-r} ${r}Q${-r} ${-r*.2} 0 ${-r*.2}T${r} ${r}Z"/></g>`;
  const C=['#ff7d6b','#5b8def','#e0a100','#2f9e74'];
  const versus='<path d="M100 22V88" stroke="#b9bfd3" stroke-width="2" stroke-dasharray="4 5"/>';
  const setups=[
    ['Everyone for themselves','30 four-player games','Quick, loud, and fair. One winner.','Sizzling Stakes: be first to brown all six sides of a steak cube.',[40,80,120,160].map((x,i)=>dot(x,56,C[i])).join('')],
    ['One against three','10 games','Uneven on purpose. The one is strong or quick, and the three must cooperate.','Smash and Crab: three share a giant crab, and one dodges for 30 seconds.',dot(52,54,C[0],21)+versus+[128,154,180].map(x=>dot(x,58,C[1],11)).join('')],
    ['Two against two','10 games','You need your partner. Good for mixing strong and new players.','Making Faces: one partner steers sideways and the other steers up and down.',dot(34,56,C[0])+dot(66,56,C[0])+versus+dot(134,56,C[1])+dot(166,56,C[1])],
    ['All together','10 games','Players against the task. Success is shared, and so is blame.','Penguin Pushers: herd baby penguins back to their parent before time runs out.',[28,54,80,106].map(x=>dot(x,56,C[3])).join('')+'<path d="M132 54H154M146 45L156 54L146 63" fill="none" stroke="#646a7e" stroke-width="3"/><path d="M170 72V34L188 42L170 50" fill="#e0a100" stroke="#e0a100" stroke-width="2"/>']
  ];
  const jobs=[['A lesson','You perform the skill once with your own hands.','Tracing a spell in Hogwarts Legacy'],['A lock','A small test stands between you and a reward.','Picking a lock or cracking a code'],['A breather','A change of pace between demanding parts.','Fishing or cards in a long adventure'],['A party','The mini games are the main event, tied together by a board or a score.','Super Mario Party']];
  demos['mini-games']=(root,{announce})=>{
    const settings={game:'timing',input:'taps'};
    root.innerHTML=frame({title:'One skill at a time.',lead:'Pick a skill and press Start. Each game takes about ten seconds.',className:'mini-demo',
      controls:segments('game','Skill',Object.entries(games).map(([id,g])=>[id,g.name]),'timing')+`<div data-input-choice>${segments('input','Input',[['taps','Rapid taps'],['hold','Hold instead']],'taps')}</div>`,
      body:`<div class="mini-layout"><div class="mini-stage" tabindex="0" role="application" aria-label="Mini game"><div class="mini-arena" data-arena></div><div class="trace-cover"><button type="button" class="demo-action mini-start">Start</button></div></div><div class="mini-side"><h3 data-name></h3><p data-skill class="mini-skill"></p><p data-how></p><button type="button" class="demo-action mini-press">Press</button><p class="trace-result" data-result aria-live="polite"></p><p class="mini-seen" data-seen></p></div></div>
      <h3 class="game-heading">Who plays against whom</h3><p class="mini-intro">The same task feels different with other people around it. Numbers and examples are from Super Mario Party.</p><ul class="setup-list">${setups.map(([name,count,text,example,art])=>`<li><svg viewBox="0 0 200 110" aria-hidden="true">${art}</svg><div><h4>${name}</h4><span class="setup-count">${count}</span><p>${text}</p><p class="setup-example">${example}</p></div></li>`).join('')}</ul>
      <h3 class="game-heading">What a mini game is for</h3><ul class="job-list">${jobs.map(([name,text,example])=>`<li><h4>${name}</h4><p>${text}</p><small>${name==='A lesson'?`<a href="#/patterns/trace-and-time">${example}</a>`:example}</small></li>`).join('')}</ul>`,
      foot:'All six games are original to Designpedia. Super Mario Party also has ten team, ten rhythm, and four Toad’s Rec Room games.'});
    const $=selector=>root.querySelector(selector),stage=$('.mini-stage'),space=$('[data-arena]'),cover=$('.trace-cover'),button=$('.mini-press');let live=null;
    const quiet=()=>{live?.stop?.();live=null;stage.dataset.state='ready';};
    function start(){
      quiet();cover.hidden=true;stage.dataset.state='playing';$('[data-result]').textContent='';delete space.dataset.open;space.innerHTML='';
      live=games[settings.game].play(space,message=>{stage.dataset.state='done';live=null;cover.hidden=false;$('.mini-start').textContent='Play again';$('[data-result]').textContent=message;announce?.(message);},{hold:settings.input==='hold'});
      stage.focus({preventScroll:true});
    }
    $('.mini-start').addEventListener('click',start);
    const down=()=>live?.press?.(),up=()=>live?.release?.();
    button.addEventListener('pointerdown',down);button.addEventListener('keydown',event=>{if((event.key===' '||event.key==='Enter')&&!event.repeat){event.preventDefault();down();}});button.addEventListener('keyup',up);
    space.addEventListener('pointerdown',event=>{if(!event.target.closest('button'))down();});window.addEventListener('pointerup',function lift(){if(!root.isConnected)window.removeEventListener('pointerup',lift);else up();});
    space.addEventListener('pointermove',event=>{const box=space.getBoundingClientRect();live?.point?.((event.clientX-box.left)*400/box.width);});
    stage.addEventListener('keydown',event=>{if(event.target.closest('button')||!live)return;if(event.key===' '){event.preventDefault();if(!event.repeat)down();}if(live.move&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();live.move(event.key==='ArrowLeft'?-1:1);}});
    stage.addEventListener('keyup',event=>{if(event.key===' ')up();});
    bind(root,settings,()=>{
      quiet();const game=games[settings.game];space.innerHTML=`<div class="arena-idle">${skillArt[settings.game]}</div>`;cover.hidden=false;$('.mini-start').textContent='Start';$('[data-result]').textContent='';
      $('[data-name]').textContent=game.name;$('[data-skill]').textContent=game.skill;$('[data-how]').textContent=settings.game==='mash'&&settings.input==='hold'?'Hold the button until the balloon is full. Same goal, no rapid pressing.':game.how;$('[data-seen]').textContent=game.seen;
      $('[data-input-choice]').hidden=settings.game!=='mash';button.hidden=['memory','catch','count'].includes(settings.game);button.textContent=settings.game==='mash'&&settings.input==='hold'?'Hold':'Press';
    });
  };
  const art=inner=>`<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  const skillArt={
    timing:art('<rect x="8" y="40" width="84" height="20" rx="5"/><rect x="54" y="40" width="18" height="20" fill="currentColor"/><path d="M40 28V72"/>'),
    mash:art('<ellipse cx="50" cy="42" rx="26" ry="30"/><path d="M50 72V92M12 30L20 34M12 54L20 50M88 30L80 34M88 54L80 50"/>'),
    memory:art('<circle cx="29" cy="29" r="14"/><rect x="58" y="15" width="28" height="28" rx="3"/><path d="M29 57L45 85H13Z"/><circle cx="72" cy="71" r="14" fill="currentColor"/>'),
    rhythm:art('<circle cx="50" cy="50" r="16" fill="currentColor"/><circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="40" opacity=".5"/>'),
    catch:art('<path d="M22 64H78L70 88H30ZM50 14V42M40 34L50 44L60 34"/>'),
    count:art('<path d="M14 34Q24 20 32 34Q40 20 50 34M50 60Q60 46 68 60Q76 46 86 60M12 76Q22 62 30 76Q38 62 48 76"/>')
  };

  /* ---------- Types of gameplay ---------- */
  const scene=(back,inner)=>`<svg viewBox="0 0 200 124" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="124" fill="${back}"/>${inner}</svg>`;
  const hero=(x,y,colour='#ff7d6b',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-22" r="8" fill="#ffe0c7"/><path d="M-9 0V-8Q-9 -14 0 -14T9 -8V0Z" fill="${colour}"/><path d="M-5 0V9M5 0V9" stroke="#20233a" stroke-width="5" stroke-linecap="round"/></g>`;
  /* id, name, group, verbs, loop, asks for, example, where the structure is borrowed */
  const types=[
    ['platform','Platform','react','Run and jump','See a gap, jump, land, and meet a harder gap.','Judging distance and timing','Super Mario Bros.','Lessons that add one small difficulty at a time.',scene('#9fd8f5','<path d="M0 104H62V124H0ZM92 84H140V96H92ZM162 62H200V74H162Z" fill="#3b8f5c"/><path d="M44 92Q76 34 108 74" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 6"/><circle cx="180" cy="44" r="8" fill="#ffc83d"/>'+hero(82,60))],
    ['shooter','Shooter','react','Aim and fire','Spot a target, aim, fire, and move before you are spotted.','Quick aim and awareness of space','Quake','Pointing tasks, and training for quick visual checks.',scene('#262b45','<g fill="none" stroke="#ff7d6b" stroke-width="4"><circle cx="122" cy="54" r="24"/><circle cx="122" cy="54" r="11"/></g><circle cx="122" cy="54" r="4" fill="#ff7d6b"/><g stroke="#fff" stroke-width="3"><path d="M122 18V34M122 74V90M86 54H102M142 54H158"/></g><path d="M34 124L52 92L68 98L58 124Z" fill="#6f78a8"/>')],
    ['fighting','Fighting','react','Strike and block','Read the other player, choose a move, and learn from the answer.','Reading people and exact inputs','Street Fighter','Practice partners who answer every move.',scene('#ffcf9f','<path d="M0 104H200V124H0Z" fill="#b5653a"/><path d="M14 14H88V24H14ZM112 14H186V24H112Z" fill="#fff"/><path d="M14 14H76V24H14ZM136 14H186V24H136Z" fill="#d8232a"/>'+hero(70,92,'#5b8def',1.25)+hero(134,92,'#20233a',1.25)+'<path d="M82 76L104 72M122 76L112 66" stroke="#ffe0c7" stroke-width="7" stroke-linecap="round"/>')],
    ['racing','Racing','react','Steer and overtake','Enter a corner, choose a line, and see the gap change.','Smooth control at speed','Mario Kart','Progress shown beside other people’s progress.',scene('#a9dcb4','<path d="M20 124C40 70 170 92 150 40C140 14 96 20 88 0H132C140 14 190 10 194 50C200 104 104 84 92 124Z" fill="#4c5270"/><path d="M56 124C74 78 188 98 172 46C162 20 116 18 110 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 8"/><rect x="70" y="86" width="26" height="15" rx="5" fill="#ff7d6b" transform="rotate(-24 83 93)"/><rect x="136" y="70" width="22" height="13" rx="5" fill="#ffc83d" transform="rotate(-32 147 76)"/>')],
    ['sports','Sports','react','Play a match','Practise, compete, and try again with the same known rules.','Skill, stamina, and teamwork','Wii Sports','Shared rules that everyone already knows.',scene('#5fae6e','<path d="M100 0V124M0 62H0" stroke="#fff" stroke-width="3"/><circle cx="100" cy="62" r="24" fill="none" stroke="#fff" stroke-width="3"/><path d="M0 34H26V90H0M200 34H174V90H200" fill="none" stroke="#fff" stroke-width="3"/>'+hero(62,66,'#5b8def')+hero(146,82,'#ff7d6b')+'<circle cx="84" cy="80" r="7" fill="#fff"/>')],
    ['puzzle','Puzzle','plan','Arrange and solve','Look, try an idea, see why it fails, and suddenly understand.','Spotting structure','Tetris','Explanations that let people find the answer.',scene('#ebe6ff','<g stroke="#ebe6ff" stroke-width="2"><path d="M56 84H80V60H104V108H56Z" fill="#5b8def"/><path d="M104 84H152V108H104Z" fill="#2f9e74"/><path d="M128 60H152V84H128Z" fill="#e0a100"/><path d="M80 12H128V36H104V36H80Z" fill="#ff7d6b"/></g><path d="M116 42V52" stroke="#646a7e" stroke-width="3" stroke-dasharray="3 4"/>')],
    ['strategy','Strategy','plan','Plan and commit','Gather, decide what to give up, act, and live with the result.','Thinking several turns ahead','Civilization','Budget exercises and trade-off workshops.',scene('#e9dcb8',Array.from({length:12},(_,i)=>{const x=30+(i%4)*46+(Math.floor(i/4)%2)*23,y=26+Math.floor(i/4)*38;return `<path d="M${x} ${y-24}L${x+21} ${y-12}V${y+12}L${x} ${y+24}L${x-21} ${y+12}V${y-12}Z" fill="${['#8fc48a','#e0c56e','#8fc48a','#7fb4e0','#e0c56e','#b98d5f'][i%6]}" stroke="#fff6df" stroke-width="3"/>`;}).join('')+'<path d="M99 70V48L117 55L99 62" fill="#d8232a" stroke="#20233a" stroke-width="3"/>')],
    ['simulation','Simulation','make','Run a system','Change one thing, watch everything else respond, and adjust.','Understanding cause and effect','The Sims','Models that let people try a policy safely.',scene('#cfe6ff','<path d="M100 22L176 60L100 98L24 60Z" fill="#8fc48a"/><path d="M100 98V110L24 72V60ZM100 98V110L176 72V60Z" fill="#5d8f5a"/><path d="M76 40L104 54V76L76 62Z" fill="#fff"/><path d="M104 54L128 42V64L104 76Z" fill="#d9deee"/><path d="M72 40L98 22L132 42L104 56Z" fill="#ff7d6b"/><circle cx="146" cy="54" r="10" fill="#2f7a4f"/><path d="M146 62V72" stroke="#6b4a2f" stroke-width="4"/>')],
    ['adventure','Adventure','explore','Search and talk','Find a clue, meet someone, and open the next part of the story.','Curiosity and patience','Monkey Island','Guided tours, museum trails, and case studies.',scene('#27345f','<circle cx="156" cy="28" r="15" fill="#ffeeb8"/><path d="M0 94Q50 62 100 88T200 80V124H0Z" fill="#16204a"/><path d="M118 88V52H152V88Z" fill="#0d1430"/><path d="M129 88V68H141V88Z" fill="#ffc83d"/>'+hero(58,90,'#5b8def')+'<path d="M70 72L78 64" stroke="#ffe0c7" stroke-width="5" stroke-linecap="round"/><circle cx="82" cy="60" r="8" fill="#ffc83d"/><circle cx="82" cy="60" r="16" fill="#ffc83d" opacity=".3"/>')],
    ['role-play','Role-playing','explore','Grow a character','Take on a task, gain strength, and choose who to become.','Long-term choices','Final Fantasy','Skill paths, with the risk of rewarding only points.',scene('#3a2c5c','<path d="M20 20H92V104H20Z" fill="#54427f"/>'+hero(56,84,'#8f97ff',1.7)+'<g fill="none" stroke="#fff" stroke-width="3"><path d="M146 30V52M146 52L122 78M146 52L170 78"/></g><circle cx="146" cy="26" r="13" fill="#ffc83d"/><circle cx="120" cy="86" r="13" fill="#7bdcae"/><circle cx="172" cy="86" r="13" fill="#54427f" stroke="#fff" stroke-width="3" stroke-dasharray="4 4"/>')],
    ['action','Action','react','Fight and dodge','Enter a room, survive, choose a reward, and go on.','Fast decisions under pressure','Hades','Short rounds with a choice between them.',scene('#4a1f33','<path d="M100 14L172 62L100 110L28 62Z" fill="#6f3048"/>'+hero(78,72,'#ffc83d',1.1)+'<path d="M94 38Q124 48 116 82" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g fill="#ff7d6b"><path d="M128 44L142 50L136 64L122 58Z"/><path d="M132 78L146 72L150 86L136 90Z"/></g>')],
    ['party','Party','share','Play together','Learn a tiny rule, laugh at the result, and swap to another.','Reading the room','Super Mario Party','Icebreakers and warm-ups.',scene('#ffe29a','<g fill="#fff" stroke="#e0a100" stroke-width="3">'+[[28,96],[58,76],[92,92],[126,74],[164,90]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="9"/>`).join('')+'</g>'+[[28,84],[58,64],[126,62],[164,78]].map(([x,y],i)=>hero(x,y,C[i],.95)).join('')+'<rect x="84" y="20" width="26" height="26" rx="5" fill="#fff" transform="rotate(12 97 33)"/><g fill="#d8232a"><circle cx="91" cy="27" r="3"/><circle cx="97" cy="33" r="3"/><circle cx="103" cy="39" r="3"/></g>')]
  ];
  const groups={react:'React',plan:'Plan',explore:'Explore',make:'Make',share:'Share'};
  const small=inner=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  const fun=[
    ['Sensation','It feels good to see, hear, or touch.',small('<path d="M6 24S13 12 24 12S42 24 42 24S35 36 24 36S6 24 6 24Z"/><circle cx="24" cy="24" r="6"/>')],
    ['Fantasy','You get to be someone else.',small('<path d="M10 40L30 18"/><path d="M34 6L36 12L42 14L36 16L34 22L32 16L26 14L32 12Z" fill="currentColor"/>')],
    ['Narrative','You want to know what happens.',small('<path d="M24 14Q16 8 6 10V36Q16 34 24 40Q32 34 42 36V10Q32 8 24 14ZM24 14V40"/>')],
    ['Challenge','You want to beat it.',small('<path d="M6 40L20 14L28 28L33 20L42 40Z"/><path d="M20 14V6L28 9L20 12"/>')],
    ['Fellowship','You do it with others.',small('<circle cx="16" cy="16" r="6"/><circle cx="33" cy="16" r="6"/><path d="M6 38Q6 26 16 26T26 38M23 38Q24 26 33 26T43 38"/>')],
    ['Discovery','You find something new.',small('<circle cx="24" cy="24" r="17"/><path d="M31 17L27 27L17 31L21 21Z"/>')],
    ['Expression','You show who you are.',small('<path d="M8 40L12 28L32 8L40 16L20 36ZM27 13L35 21"/>')],
    ['Submission','You unwind and let time pass.',small('<path d="M10 18H34V30Q34 38 26 38H18Q10 38 10 30ZM34 22H38Q42 22 42 26T38 30H34M17 6V12M26 6V12"/>')]
  ];
  const aims=[['Charades',['Fellowship','Expression','Challenge']],['Quake',['Challenge','Sensation','Fantasy']],['The Sims',['Discovery','Fantasy','Expression','Narrative']],['Final Fantasy',['Fantasy','Narrative','Expression','Discovery','Challenge','Submission']]];
  demos['gameplay-types']=root=>{
    const settings={group:'all',type:'platform',aim:'Charades'};
    root.innerHTML=frame({title:'What do you actually do?',lead:'Choose a kind of game to see its loop. Filter by what it mostly asks of you.',className:'types-demo',
      controls:segments('group','Mostly asks you to',[['all','All'],...Object.entries(groups)],'all'),
      body:`<div class="play-layout"><ul class="play-grid">${types.map(([id,name,,verbs,,,,,picture])=>`<li data-type="${id}"><button type="button" data-set="type" data-option="${id}" aria-pressed="${id==='platform'}">${picture}<strong>${name}</strong><span>${verbs}</span></button></li>`).join('')}</ul><div class="play-detail" data-detail aria-live="polite"></div></div>
      <h3 class="game-heading">Eight reasons to play</h3><p class="mini-intro">The MDA paper describes games by the enjoyment they aim for. Pick one of its examples.</p>${segments('aim','Example game',aims.map(([name])=>[name,name]),'Charades')}<ul class="fun-list">${fun.map(([name,text,picture])=>`<li data-fun="${name}">${picture}<div><h4>${name}</h4><p>${text}</p></div></li>`).join('')}</ul>`,
      foot:'Scenes are original drawings, not pictures of the games named. Short descriptions of the eight kinds are in our own words. The paper also lists competition for Quake.'});
    bind(root,settings,key=>{
      const visible=types.filter(t=>settings.group==='all'||t[2]===settings.group);
      if(key==='group'&&!visible.some(t=>t[0]===settings.type)){settings.type=visible[0][0];root.querySelectorAll('[data-set="type"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.option===settings.type)));}
      root.querySelectorAll('[data-type]').forEach(item=>{item.hidden=!visible.some(t=>t[0]===item.dataset.type);});
      const [,name,group,verbs,cycle,asks,example,borrow,picture]=types.find(t=>t[0]===settings.type);
      root.querySelector('[data-detail]').innerHTML=`${picture}<h3>${name}</h3><p class="mini-skill">${verbs}</p><dl><div><dt>The loop</dt><dd>${cycle}</dd></div><div><dt>Asks for</dt><dd>${asks}</dd></div><div><dt>Example</dt><dd>${example}</dd></div><div><dt>Borrow it for</dt><dd>${borrow}</dd></div></dl><span class="setup-count">${groups[group]}</span>`;
      const wanted=aims.find(a=>a[0]===settings.aim)[1];root.querySelectorAll('[data-fun]').forEach(item=>{item.dataset.on=String(wanted.includes(item.dataset.fun));});
    });
  };

  sketches['trace-and-time']='<rect width="330" height="130" fill="#151d2c"/><path d="M60 96C90 6 160 6 178 66S250 122 276 34" fill="none" stroke="#b99a45" stroke-width="7"/><path d="M60 96C90 6 160 6 178 66" fill="none" stroke="#58a6ff" stroke-width="7"/><path d="M60 96C68 72 78 54 90 42" fill="none" stroke="#ff4a4a" stroke-width="9" stroke-linecap="round"/><g fill="#fff"><circle cx="124" cy="29" r="9"/></g><circle cx="178" cy="66" r="12" fill="#8fe3ff"/><circle cx="236" cy="96" r="10" fill="#151d2c" stroke="#f1dc93" stroke-width="4"/>';
  sketches.lockpicking='<rect width="330" height="130" fill="#222b33"/><circle cx="150" cy="65" r="58" fill="#6f9c8d"/><g fill="#efe3bd"><circle cx="109" cy="24" r="12"/><circle cx="109" cy="106" r="7"/><circle cx="191" cy="24" r="7"/><circle cx="191" cy="106" r="12"/></g><circle cx="150" cy="65" r="38" fill="#b9767a"/><circle cx="121" cy="65" r="9" fill="#efe3bd"/><circle cx="121" cy="65" r="5" fill="#ff4a4a"/><circle cx="150" cy="65" r="17" fill="#222b33"/><path d="M191 98L198 106L191 114L184 106Z" fill="#1fae62"/><circle cx="252" cy="92" r="20" fill="#3fd68a"/><circle cx="252" cy="92" r="8" fill="#222b33"/><rect x="238" y="12" width="28" height="48" rx="6" fill="#d9c48d"/>';
  sketches['mini-games']=['timing','rhythm','catch','memory'].map((id,i)=>`<g transform="translate(${10+i*80} 30)"><rect width="70" height="70" rx="12" fill="${['#ffe2dd','#e6e8ff','#e2f4ea','#fff0c9'][i]}"/><svg x="10" y="10" width="50" height="50" viewBox="0 0 100 100" color="#20233a">${skillArt[id]}</svg></g>`).join('');
  sketches['gameplay-types']=['platform','puzzle','strategy','racing','adventure','party'].map((id,i)=>`<svg x="${2+(i%3)*110}" y="${2+Math.floor(i/3)*64}" width="106" height="60" viewBox="0 0 200 124" preserveAspectRatio="xMidYMid slice">${types.find(t=>t[0]===id)[8]}</svg>`).join('');
})();
