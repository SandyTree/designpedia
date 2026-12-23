/* Demonstrations for playbook-content.js. The laundry room at Number 12, its residents, and all drawings are invented for Designpedia. */
(() => {
  const {demos,sketches,frame,segments,range,bind}=window.DesignpediaPatternDemos;
  const {INK,BLUE,RUST,SAND,PALE,MINT,GREY,at,path,box,dot,text,times,picture,person,lamp,machine,basket,note,stairs,plant,arrow,arrowhead}=window.DesignpediaSceneArt;
  const reading='<p class="pattern-reading" data-reading aria-live="polite"></p>';
  const titles=Object.fromEntries(window.Designpedia.articles.map(a=>[a.slug,a.title]));
  const links=slugs=>`<ul class="scene-links">${slugs.map(slug=>`<li><a href="#/patterns/${slug}">${titles[slug]}</a></li>`).join('')}</ul>`;
  const say=(root,name,words)=>{root.querySelector('[data-reading]').innerHTML=`<strong>${name}.</strong> ${words}`;};
  const split='<div class="scene-split"><div class="scene-stage" data-stage></div><div class="scene-side" data-side aria-live="polite"></div></div>';
  const show=(root,stage,side)=>{root.querySelector('[data-stage]').innerHTML=stage;root.querySelector('[data-side]').innerHTML=side;};
  const facts=pairs=>`<dl class="scene-facts">${pairs.map(([term,words])=>`<div><dt>${term}</dt><dd>${words}</dd></div>`).join('')}</dl>`;
  const story='The laundry room at Number 12 and everyone in it are invented.';
  const wall=(w,h,floor,fill='#eef0f8')=>`<rect width="${w}" height="${h}" fill="${fill}"/><path d="M0 ${floor}H${w}V${h}H0Z" fill="#d9dced"/>${path(`M0 ${floor}H${w}`,INK,2)}`;

  window.DesignpediaPlaybookScenes={links,split,show,facts,story,wall};

  /* 1. The cycle */
  const phases=[
    ['Understand','Learn what the problem is about','The housing company asks for “a better booking list”. You read the complaints and ask who writes them, and when.',['why-how-ladder','stakeholder-map','customer-interviews'],
      ()=>wall(420,300,250)+box(40,40,150,190)+text(115,68,'COMPLAINTS',{size:14})+times(5,i=>path(`M56 ${94+i*26}H${[170,150,164,132,158][i]}`,GREY,5))+at(290,262,1.25,person('noor',{pose:'think'}))],
    ['Observe','Watch what really happens','Sam carries a full basket down four floors, finds both machines busy, and carries it up again. Nobody had written that in a complaint.',['aeiou','empathy-map','day-in-the-life','lead-users'],
      ()=>wall(420,300,250)+at(30,158,1,machine({busy:true}))+at(112,158,1,machine({busy:true}))+at(420,90,[-1,1],stairs(5,28,32))+at(264,250,1.1,person('sam',{pose:'hold',mood:'surprised'}))+at(274,142,.9,basket())+dot(236,60,24,'#fff',`stroke="${INK}" stroke-width="2.5"`)+text(236,68,'?!',{size:22})],
    ['Define','Choose what to solve','Sam needs to know whether a machine is free before picking up the basket. The booking list was never the point.',['point-of-view','nine-windows','jobs-to-be-done'],
      ()=>wall(420,300,250)+note(38,44,'Sam needs to',{w:180,h:46,size:17})+note(46,96,'know before going down,',{w:230,h:46,size:17,fill:'#fff'})+note(40,148,'because the basket is heavy.',{w:262,h:46,size:17})+at(352,262,1.1,person('noor',{pose:'up',mood:'happy'}))],
    ['Ideate','Look for many answers','Bells, webcams, lights, a neighbour with a whistle. Forty ideas in half an hour, and no judging until after coffee.',['brainstorming','scamper','sorting-ideas'],
      ()=>wall(420,300,250)+[['bell',92,24,SAND],['lamp',176,18,MINT],['camera',260,28,PALE],['whistle',96,86,PALE],['flag',180,82,SAND],['smell?',264,92,MINT]].map(([w,x,y,f],i)=>note(x,y,w,{w:78,h:50,fill:f,turn:[-4,3,-2,4,-3,5][i],size:15})).join('')+at(46,266,1.02,person('iris',{pose:'point',mood:'happy'}))+at(384,266,1.1,at(0,0,[-1,1],person('olav',{pose:'up',mood:'happy'})))],
    ['Prototype','Build just enough to try','A bicycle lamp is taped up by the front door. Olav switches it on by hand when a machine is free.',['prototype-path','paper-prototype','bodystorming','wizard-of-oz'],
      ()=>wall(420,300,250)+box(54,70,96,180,'#c9a57e')+dot(136,164,5)+box(190,76,74,52,'#fff')+text(227,146,'free!',{size:15})+lamp(227,102,true,13)+path('M190 84L176 78M264 84L278 78M190 122L176 128M264 122L278 128',GREY,8)+at(334,262,1.15,at(0,0,[-1,1],person('olav',{pose:'reach'})))],
    ['Test','Let people use it and learn','Sam looks at the lamp and stays upstairs with the basket. Iris cannot tell red from green, so the next lamp needs a shape as well.',['feedback-capture-grid','comprehension-testing','split-test'],
      ()=>wall(420,300,250)+box(170,44,74,52,'#fff')+lamp(207,70,true,13)+at(90,262,1.15,person('sam',{pose:'up',mood:'happy'}))+at(330,262,1.12,at(0,0,[-1,1],person('iris',{pose:'think'})))+dot(262,82,17,'#fff',`stroke="${INK}" stroke-width="2.5"`)+text(262,89,'?',{size:20})]
  ];
  demos['design-thinking-cycle']=root=>{
    const settings={phase:'0'};
    root.innerHTML=frame({title:'One problem, six ways of working.',lead:'Go round the cycle. Each phase opens the techniques that belong there.',
      controls:segments('phase','Phase',phases.map(([name],i)=>[i,`${i+1}. ${name}`]),0),body:split,foot:story});
    bind(root,settings,()=>{
      const n=Number(settings.phase),[name,goal,words,slugs,scene]=phases[n];
      const ring=phases.map((_,i)=>{const a=(i*60-90)*Math.PI/180,x=80+Math.cos(a)*54,y=80+Math.sin(a)*54;return dot(x,y,i===n?17:13,i===n?BLUE:'#fff',`stroke="${i===n?BLUE:INK}" stroke-width="2"`)+text(x,y+5,i+1,{size:14,fill:i===n?'#fff':INK});}).join('');
      show(root,picture(600,300,`${name}: ${goal.toLowerCase()}`,`<rect width="600" height="300" fill="#fff"/>${at(10,70,1,dot(80,80,54,'none',`stroke="${GREY}" stroke-width="2.5"`)+ring)}${text(90,262,'and round again',{size:14,fill:'#646a7e'})}<svg x="180" width="420" height="300" viewBox="0 0 420 300">${scene()}</svg>`),
        `<p class="eyebrow">Phase ${n+1}</p><h3>${goal}</h3><p>${words}</p><p><strong>Techniques for this phase</strong></p>${links(slugs)}`);
    });
  };

  /* 2. Groan zone: each thread is one idea, spreading to the middle and gathering or stopping. */
  const spread=(t,shape)=>shape==='double'?Math.sin(Math.PI*((t*2)%1)):Math.sin(Math.PI*t);
  const offset=i=>(((i*7)%23)/22-.5)*2;
  function diamond(t,shape){
    const X=v=>50+v*560,Y=(v,i)=>150+offset(i)*112*spread(v,shape);
    const line=i=>{let d='';for(let k=0;k<=40;k++){const v=k/40;d+=`${k?'L':'M'}${X(v).toFixed(1)} ${Y(v,i).toFixed(1)}`;}return d;};
    const edge=(sign)=>Array.from({length:61},(_,k)=>{const v=(sign>0?k:60-k)/60;return `${X(v).toFixed(1)} ${(150-sign*118*spread(v,shape)).toFixed(1)}`;}).join('L');
    const groan=shape==='double'?[[.18,.32],[.68,.82]]:[[.38,.64]];
    return `<rect width="660" height="330" fill="#fff"/><path d="M${edge(1)}L${edge(-1)}Z" fill="#eef0f8"/><g>${groan.map(([a,b])=>`<rect x="${X(a)}" y="26" width="${(b-a)*560}" height="248" fill="${SAND}" opacity=".5" rx="6"/>${text(X((a+b)/2),20,'groan zone',{size:14,fill:'#7a3c00'})}`).join('')}</g>${times(23,i=>path(line(i),'#c3c7e6',1.2))}
      <path d="M${X(t)} 30V272" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/>${times(23,i=>dot(X(t),Y(t,i),6,[BLUE,RUST,'#3f7d62','#6b4a9e'][i%4],'stroke="#fff" stroke-width="1.5"'))}
      ${shape==='double'?text(X(.25),304,'find the right problem',{size:15})+text(X(.75),304,'find the right solution',{size:15}):text(X(.17),304,'open up',{size:15})+text(X(.84),304,'close down',{size:15})}`;
  }
  demos['groan-zone']=root=>{
    const settings={shape:'single',time:0};
    root.innerHTML=frame({title:'Where are we in the mess?',lead:'Drag through the project. Every dot is an idea or an opinion in the room.',
      controls:segments('shape','Shape',[['single','One decision'],['double','Double Diamond']],'single')+range('time','Time',0,100,0,'%'),body:split,foot:'A sketch of how a group can feel, and not a measurement.'});
    bind(root,settings,()=>{
      const t=settings.time/100,local=settings.shape==='double'?(t<=.5?t*2:t*2-1):t,second=settings.shape==='double'&&t>.5;
      const [title,words,tip,mood]=local<.04?['Everyone thinks they agree','The brief sounds simple. Nobody has asked what the others mean by it.','Write down what each person expects, before you compare.','calm']
        :local<.36?['Opening up','New ideas arrive faster than they can be sorted. That is what should happen now.','Say “we are only collecting”. Ask for one more.','happy']
        :local<.66?['The groan zone','Everybody has a different picture, and somebody wants to vote and go home. The group is tired, and close to understanding each other.','Slow down. Ask people to explain a view that is not their own.','tired']
        :local<.97?['Closing down','Ideas are combined, dropped, and tested against each other. The words start to mean the same thing to everyone.','Use criteria that you agreed on earlier. Write down why something was left out.','calm']
        :[settings.shape==='double'&&!second?'One clear problem':'One decision','Fewer ideas, and more behind them. People can explain the choice to someone who was not there.','Check with those who were quiet before you move on.','happy'];
      const crew=['sam','iris','olav'].map((who,i)=>at(60+i*66,150,.92,person(who,{mood,pose:mood==='tired'?['think','hips','down'][i]:mood==='happy'?['up','down','up'][i]:'down'}))).join('');
      show(root,picture(660,330,`${title}. ${settings.time} percent of the way through`,diamond(t,settings.shape)),`${picture(260,154,'Three people: '+title.toLowerCase(),crew)}<h3>${title}</h3><p>${words}</p><p><strong>What helps:</strong> ${tip}</p>`);
    });
  };

  /* 3. Prototype path */
  const cup=(x,y)=>`<g transform="translate(${x} ${y})">${box(0,0,22,18,'#fff',INK,2)}${path('M22 4Q32 4 30 10T22 14M6 -5Q4 -10 7 -14M14 -5Q12 -10 15 -14',INK,1.8)}</g>`;
  const protos=[
    ['Initial idea','What do we already have in our heads?','A sketch of a lamp by the door. It takes a minute, and it helps everyone talk about the same thing.','People understand the drawing at once.',
      box(120,50,220,190,'#fff')+path('M160 200V110H214V200M206 158h1M254 112a17 17 0 1 1 1 0M242 128H268M245 135H265M230 84L238 90M278 84L270 90M254 62V72',INK,3)+path('M200 226Q250 214 306 228',GREY,2)],
    ['Critical function','Does the one essential thing work?','A lamp that knows when the machine stops. Only a sensor on the lid, ten metres of wire, and a bulb. No box, no design.','The sensor also reacts when somebody just leans on the machine.',
      at(70,130,1.3,machine())+path('M166 150Q230 100 270 190T380 130',RUST,3)+lamp(390,112,true,17)+box(150,134,18,18,RUST)],
    ['Benchmark','Who has solved this somewhere else?','Parking garages show free spaces with a light above each one. So the team hangs a light over every machine.','You see it across the room, but you still have to walk down.',
      times(4,i=>at(56+i*92,136,1,machine({busy:i!==2}))+path(`M${93+i*92} 40V74`,INK,2)+lamp(93+i*92,86,i===2,12))+path('M40 40H430',INK,3)],
    ['Dark horse','What if there were no laundry room?','The room was the one thing nobody had questioned. Here the basket goes out of the window, and comes back clean.','People do not mind the washing. They mind the stairs.',
      box(60,20,150,230,'#cfd4ec')+times(6,i=>box(80+(i%2)*62,38+Math.floor(i/2)*70,42,46,i===1?SAND:'#fff'))+path('M205 36H300M290 36V118',INK,3)+at(264,122,.8,basket())+at(300,206,1,box(0,-14,96,46,MINT)+box(96,4,34,28,MINT)+dot(24,34,11)+dot(104,34,11))],
    ['Funky','What if money and permission did not matter?','A café among the machines, with plants, a record player, and a disco ball that turns when a wash is done.','Somebody stays for an hour. Waiting is not the problem when the place is nice.',
      path('M230 0V34',INK,2)+dot(230,54,22,PALE,`stroke="${INK}" stroke-width="2.5"`)+path('M210 46H250M208 58H252M222 34V74M238 34V74',INK,1.2)+path('M196 74L150 120M262 74L312 122M230 82V112',SAND,6)+at(40,158,1,machine({busy:true}))+at(126,250,1.3,plant())+box(196,196,90,8,SAND)+path('M240 204V250',INK,4)+cup(210,174)+cup(252,174)+at(330,250,1,person('iris',{mood:'happy',pose:'up'}))+at(400,250,1.1,plant())],
    ['Vision','Which parts belong together?','A light in the stairwell on every floor, one good bench, and coffee on Tuesdays. One picture made from the best pieces.','Three residents ask when it will be ready.',
      path('M230 20V250',GREY,2)+times(3,i=>path(`M40 ${90+i*78}H210`,INK,2.5)+lamp(180,56+i*78,true,9)+box(60,32+i*78,40,58,'#c9a57e'))+at(252,158,1,machine())+box(340,206,90,9,SAND)+path('M352 215V250M418 215V250',INK,4)+cup(376,184)],
    ['Functional','Does it work for a week, for real people?','Real lamps on two floors, driven by the sensor. The case is a lunch box. Everything that matters works.','It saves Sam three trips. The bulb is too bright at night.',
      box(110,60,240,150,MINT,INK,3,16)+path('M110 92H350',INK,2)+lamp(180,150,true,24)+text(270,144,'1 free',{size:26})+text(270,170,'machine 2 is busy',{size:14})+path('M210 48H250V60M230 210V250',INK,5)],
    ['Finished, then final','Can it be made, repaired, and lived with?','A flat lamp with a shape for each state, made from standard parts. The caretaker can change it without calling anybody.','Now the questions are about price, spare parts, and who looks after it.',
      box(130,42,200,176,'#fff',INK,3,24)+dot(184,112,30,'#3f9d74')+path('M172 112L181 121L198 102','#fff',5)+box(246,82,60,60,'#e6e8f3',INK,2.5,6)+path('M262 98L290 126M290 98L262 126',GREY,5)+text(184,172,'free',{size:18})+text(276,172,'busy',{size:18})+dot(146,58,3)+dot(314,58,3)+dot(146,202,3)+dot(314,202,3)]
  ];
  const bold=[22,38,52,96,88,56,30,12];
  demos['prototype-path']=root=>{
    const settings={step:'0'};
    root.innerHTML=frame({title:'Get stranger before you get exact.',lead:'Follow one idea through eight prototypes.',
      controls:segments('step','Prototype',protos.map(([name],i)=>[i,name]),0),body:split,foot:story+' The curve is a sketch of the idea, without real numbers.'});
    bind(root,settings,()=>{
      const n=Number(settings.step),[name,question,words,learned,scene]=protos[n];
      const p=i=>[40+i*54,96-bold[i]*.8],curve=bold.map((_,i)=>{const [x,y]=p(i);if(!i)return `M${x} ${y}`;const [a,b]=p(i-1);return `C${a+27} ${b} ${x-27} ${y} ${x} ${y}`;}).join('');
      show(root,picture(460,390,`${name}. ${words}`,wall(460,270,250)+scene+`<rect y="270" width="460" height="120" fill="#fff"/>${at(0,280,1,path(curve,GREY,3)+protos.map((_,i)=>dot(...p(i),i===n?9:5,i===n?BLUE:'#fff',`stroke="${i===n?BLUE:GREY}" stroke-width="2.5"`)).join('')+text(12,14,'bold',{size:13,anchor:'start',fill:'#646a7e'})+text(12,104,'exact',{size:13,anchor:'start',fill:'#646a7e'}))}`),
        `<p class="eyebrow">Prototype ${n+1} of 8</p><h3>${question}</h3><p>${words}</p><p><strong>What it taught:</strong> ${learned}</p>`);
    });
  };

  /* 4. Why–how ladder */
  const rungs=[
    ['Make a nicer booking list','Too narrow. The answer is already in the question, and it is a piece of paper.',()=>box(150,30,160,210)+text(230,60,'BOOKING',{size:18})+times(5,i=>path(`M166 ${88+i*30}H294`,GREY,2)+(i<3?path(`M176 ${80+i*30}Q200 ${66+i*30} 236 ${80+i*30}`,BLUE,2.5):''))],
    ['Show when a machine is free','A clear task with several answers. Good, if you already know that waiting is the real trouble.',()=>wall(460,270,236)+at(80,144,1,machine({busy:true}))+at(166,144,1,machine())+lamp(203,110,true,11)+lamp(117,110,false,11)+at(330,240,1.1,at(0,0,[-1,1],person('sam',{pose:'think'})))],
    ['Make washing day fit into the rest of life','Still about the laundry, and open enough for a lamp, a lift, a later closing time, or a neighbour.',()=>wall(460,270,236)+box(30,30,96,76,'#cfe3ee')+path('M78 30V106M30 68H126',INK,2)+at(70,240,.95,person('child',{pose:'up',mood:'happy'}))+at(190,240,1.1,person('sam',{pose:'hold',mood:'happy'}))+at(202,130,.9,basket())+box(300,166,130,9,SAND)+path('M314 175V236M416 175V236',INK,4)+cup(330,144)+plantAt(396,166)],
    ['Give neighbours an easier shared life','Wider than washing. Bicycles, waste, noise, and the garden belong here too. Useful, if the housing company agrees to that much.',()=>`<rect width="460" height="270" fill="#eef0f8"/>`+box(90,30,220,210,'#cfd4ec')+times(9,i=>box(112+(i%3)*66,48+Math.floor(i/3)*52,40,36,[1,3,8].includes(i)?SAND:'#fff'))+box(180,200,40,40,'#c9a57e')+path('M20 240H440',INK,2.5)+at(350,240,.62,person('iris',{pose:'up'}))+at(396,240,.62,person('olav'))],
    ['Make the city a better place to live','Too wide. Every idea fits, so no idea is wrong, and nobody knows what to do on Monday.',()=>`<rect width="460" height="270" fill="#eef0f8"/>`+times(11,i=>{const h=[60,104,84,150,70,126,92,170,76,112,58][i];return box(20+i*39,232-h,34,h,[PALE,'#cfd4ec','#fff',SAND][i%4],INK,2)+times(Math.floor(h/26),k=>dot(37+i*39,244-h+k*24,2.5));})+path('M0 232H460',INK,3)]
  ];
  function plantAt(x,y){return at(x,y,.8,plant());}
  demos['why-how-ladder']=root=>{
    let level=0;
    root.innerHTML=frame({title:'Is this the right size of problem?',lead:'Ask “why?” to climb and “how?” to go down. Stop where you would like to start working.',
      controls:'<div class="heatmap-segments"><button type="button" data-ladder="1">Why does that matter?</button><button type="button" data-ladder="-1">How could that happen?</button></div>',body:split,foot:story});
    const render=()=>{
      const [name,words,scene]=rungs[level];
      const ladder=path('M52 20V376M128 20V376',INK,5)+rungs.map((_,i)=>{const y=346-i*76;return path(`M52 ${y}H128`,i===level?BLUE:GREY,i===level?9:5)+(i===level?dot(90,y-24,17,BLUE)+text(90,y-18,['–','','✓','','+'][i]||'•',{size:19,fill:'#fff'}):'');}).join('');
      show(root,picture(660,390,`Step ${level+1} of 5: ${name}`,`<rect width="660" height="390" fill="#fff"/>${ladder}${text(162,34,'wider',{size:14,anchor:'start',fill:'#646a7e'})}${text(162,376,'narrower',{size:14,anchor:'start',fill:'#646a7e'})}<svg x="176" y="56" width="460" height="270" viewBox="0 0 460 270">${scene()}</svg>`),
        `<p class="eyebrow">${['Too narrow','A clear task','A good place to start','Wide','Too wide'][level]}</p><h3>${name}</h3><p>${words}</p>${level===2?'<p><strong>Try another way down.</strong> From here you could also ask how to make the stairs easier, or how Sam could do less washing.</p>':''}`);
      root.querySelector('[data-ladder="1"]').disabled=level===4;root.querySelector('[data-ladder="-1"]').disabled=level===0;
    };
    root.querySelectorAll('[data-ladder]').forEach(b=>b.addEventListener('click',()=>{level+=Number(b.dataset.ladder);render();}));render();
  };

  /* 5. Empathy map: [text, what the guess is based on] */
  const fields=[
    ['Sees',[['Both machines going round'],['A note: “Do NOT touch my clothes”']],''],
    ['Hears',[],'Nothing here yet. What do neighbours say on the stairs?'],
    ['Says',[['“I’ll just try again later.”'],['“It’s fine, really.”']],''],
    ['Does',[['Walks down with a full basket, and up again'],['Looks through the window from the yard first']],''],
    ['Thinks & feels',[['Tired of planning the evening around a machine','from a sigh on the stairs'],['Embarrassed to ask who is washing','we would be']],'Only guesses here. Ask Sam: “What went through your mind?”'],
    ['Pains',[['Four floors with ten kilos'],['Losing the evening','not mentioned']],''],
    ['Gains',[['Wants a new machine','assumed by the company']],'Only a guess here. What would a good Tuesday look like?']
  ];
  demos['empathy-map']=root=>{
    const settings={notes:'all'};
    root.innerHTML=frame({title:'How much do we know about Sam?',lead:'The map looks full. Take the guesses away, and see what to ask next.',
      controls:segments('notes','Show',[['all','Everything we wrote'],['seen','Only what we saw or heard']],'all'),body:`<div class="empathy-grid" data-map></div>${reading}`,foot:story});
    bind(root,settings,()=>{
      const only=settings.notes==='seen';
      const section=([title,items,empty])=>{const list=items.filter(([,guess])=>!only||!guess);return `<section><h3>${title}</h3>${list.length?`<ul>${list.map(([words,guess])=>`<li ${guess?'data-guess':''}>${words}${guess?`<small>Guess: ${guess}</small>`:''}</li>`).join('')}</ul>`:`<p class="empty">${empty}</p>`}</section>`;};
      const sam=`<figure>${picture(170,170,'Sam with a full laundry basket',at(74,166,1.1,person('sam',{pose:'hold',mood:only?'calm':'tired'}))+at(86,58,.9,basket()))}<figcaption><strong>Sam</strong>, Tuesday, 18:40</figcaption></figure>`;
      root.querySelector('[data-map]').innerHTML=section(fields[0])+section(fields[4])+section(fields[1])+section(fields[2])+sam+section(fields[3])+section(fields[5])+'<div></div>'+section(fields[6]);
      say(root,only?'The holes are the result':'Eleven notes, four of them guessed',only?'We know what Sam does, and almost nothing about what Sam hears, feels, or hopes for. That is the plan for the next interview.':'Dashed notes are guesses. In a real map they often look exactly like the rest.');
    });
  };

  /* 6. AEIOU */
  const letters=[
    ['Activities','What are people doing?',['Carrying, waiting, and reading the list to the end.','One person is only here to check, and leaves again.'],'Waiting takes longer than washing.'],
    ['Environment','What is the place like?',['A basement with one small window and a bare bulb.','The only seat faces the wall.'],'The room tells you to be quick. The machines make you stay.'],
    ['Interactions','Who and what meets whom?',['People talk to each other through notes.','Sam and Iris greet each other and then look away.'],'Everything important is said on paper, and mostly in capital letters.'],
    ['Objects','Which things are used?',['A booking list with no free lines, and a pencil on a string.','A brick that holds the door open.'],'The brick is a home-made answer. Arms are full, and the door is heavy.'],
    ['Users','Who is here, and who is not?',['Sam with a full basket, and Iris with a few things.','Nobody with a pram or a walking stick. There are eleven steps down.'],'The people with the largest need may never appear in your notes.']
  ];
  function room(active){
    const layer=(who,body)=>`<g class="move" opacity="${who.includes(active)?1:.22}">${body}</g>`;
    return wall(660,390,316,'#f4f5fb')
      +layer([1],box(60,34,96,54,'#cfe3ee')+path('M108 34V88',INK,2)+path('M330 0V34',INK,2)+dot(330,46,13,SAND,`stroke="${INK}" stroke-width="2.5"`)+path('M306 58L292 68M354 58L368 68M330 66V80','#d99a1c',2.5)+box(236,262,64,9,SAND)+path('M244 271V316M292 271V316M240 262V214H248',INK,4))
      +layer([3],at(40,204,1.22,machine({busy:true}))+at(136,204,1.22,machine({busy:true})))
      +layer([2],note(66,226,'DO NOT|TOUCH',{w:62,h:40,size:12,turn:-5})+note(226,104,'whose socks??',{w:112,h:32,size:14,turn:3}))
      +layer([3],box(386,26,82,104)+text(427,46,'LIST',{size:14})+times(5,i=>path(`M396 ${62+i*14}H458`,BLUE,3))+path('M468 38Q484 60 478 86',INK,1.5)+path('M478 86L474 104',RUST,5))
      +layer([1,4],at(660,176,[-1,1],stairs(5,26,28)))
      +layer([3],box(498,298,34,18,RUST))
      +layer([0,2,4],at(340,320,1.18,at(0,0,[-1,1],person('iris',{pose:'think'})))+at(462,320,1.18,at(0,0,[-1,1],person('sam',{pose:'hold',mood:'surprised'})))+at(386,202,.95,basket()))
      +(active===4?path('M612 74a14 14 0 1 1 .1 0M600 80Q612 72 624 80L628 126H596ZM604 126V172M620 126V172M600 88L586 116M582 112H590M586 114V174',GREY,3,'none','stroke-dasharray="5 6"')+text(612,36,'not here',{size:14,fill:'#646a7e'}):'');
  }
  demos.aeiou=root=>{
    const settings={letter:'0'};
    root.innerHTML=frame({title:'Look at the same room five times.',lead:'Choose a letter. The rest of the room steps back.',
      controls:segments('letter','Look for',letters.map(([name],i)=>[i,name]),0),body:split,foot:story});
    bind(root,settings,()=>{const n=Number(settings.letter),[name,question,notes,found]=letters[n];show(root,picture(660,390,`The laundry room, with ${name.toLowerCase()} in focus. ${notes.join(' ')}`,room(n)),`<p class="eyebrow">${name}</p><h3>${question}</h3>${notes.map(x=>`<p>${x}</p>`).join('')}<p><strong>Worth writing down:</strong> ${found}</p>`);});
  };

  /* 7. Jobs to be done */
  const flask=(x,y,s=1)=>at(x,y,s,box(-16,-76,32,76,BLUE,INK,2.5,6)+box(-13,-94,26,20,SAND,INK,2.5,5)+path('M-16 -56H16',INK,2)+path('M-6 -44V-14','#8f94e0',5));
  const jobs=[
    ['On the 06:52 train','I have to be awake before I arrive','have something warm in one hand','the dull part of the morning feels like mine',['A paper cup from the station','An energy drink','Twenty minutes of sleep'],'It must fit under a train seat, and never leak on a coat.',
      `<rect width="460" height="300" fill="#eef0f8"/>`+box(40,34,170,104,'#cfe3ee',INK,3,14)+box(250,34,170,104,'#cfe3ee',INK,3,14)+path('M52 118Q90 84 124 112T198 104M262 110Q310 84 350 112T408 100','#7fa98f',4)+box(110,190,130,60,'#8f94d8',INK,2.5,10)+box(96,120,30,130,'#8f94d8',INK,2.5,10)+at(150,250,1.15,person('noor',{legs:'sit',pose:'reach',mood:'tired'}))+flask(204,162,.62)+path('M0 262H460',INK,3)],
    ['In the sandpit','the children get cold and will not go home','keep something hot for later','we can stay outside a little longer',['Going home','The café on the corner','A thicker pair of mittens'],'It must be easy to open with gloves, and pour without burning small hands.',
      `<rect width="460" height="300" fill="#e6eef6"/>`+times(16,i=>dot(20+(i*83)%440,18+(i*47)%130,3.5,'#fff'))+path('M0 244H460',INK,2.5)+`<path d="M0 245H460V300H0Z" fill="#fff"/><path d="M60 262Q200 226 330 262L318 288H72Z" fill="${SAND}" stroke="${INK}" stroke-width="2.5"/>`+at(150,262,.72,person('child',{pose:'up',mood:'happy'}))+at(210,264,.68,at(0,0,[-1,1],person('child',{pose:'hips'})))+at(384,258,1.12,at(0,0,[-1,1],person('iris',{pose:'reach'})))+flask(342,166,.7)],
    ['On the night shift','it is four o’clock and the canteen is closed','take a real break at my own desk','I last until morning',['The vending machine','A walk down the corridor','A chat with whoever is awake'],'It must keep the heat for eight hours, and look at home beside papers.',
      `<rect width="460" height="300" fill="#2b3160"/>`+box(50,34,120,100,'#171b3d','#8f94d8',3)+dot(136,62,13,SAND)+dot(80,60,1.8,'#fff')+dot(98,92,1.8,'#fff')+`<path d="M396 104L306 196H430Z" fill="${SAND}" opacity=".3"/><path d="M384 108L394 88L416 100L408 118Z" fill="${RUST}"/>`+path('M432 196V120L410 102','#8f94d8',4)+at(236,280,1.15,person('olav',{legs:'sit',mood:'tired',pose:'reach'}))+box(270,196,170,11,'#c9a57e')+path('M424 207V282',SAND,4)+flask(310,196,.72)+path('M346 194h46M350 188h40','#fff',4)]
  ];
  demos['jobs-to-be-done']=root=>{
    const settings={who:'0'};
    root.innerHTML=frame({title:'Same flask. What was it hired for?',lead:'Change the situation, and look at what the flask competes with.',
      controls:segments('who','Situation',jobs.map(([name],i)=>[i,name]),0),body:split,foot:'Invented situations.'});
    bind(root,settings,()=>{const [name,when,want,so,rivals,must,scene]=jobs[Number(settings.who)];show(root,picture(460,300,`${name}: a person with a blue flask`,scene),`<p class="eyebrow">The job</p><h3>When ${when}, I want to ${want}, so that ${so}.</h3>${facts([['Could be hired instead',rivals.join('. ')+'.'],['So the design',must]])}`);});
  };

  /* 8. Hook canvas */
  const hooks=[
    ['trigger','Trigger',[['kind','At a time I chose','A reminder after dinner, set by the player.'],['trap','Whenever I am away','Seven messages a day: “Your ukulele misses you.”']]],
    ['action','Action',[['kind','Play one short song','Small enough for a tired evening.'],['trap','Open and scroll','The easiest thing to do is not to play.']]],
    ['reward','Variable reward',[['kind','A new tune, and done','You do not know which tune is next. When it ends, the evening is yours.'],['trap','One more clip, for ever','There is always another surprise, and there is no end.']]],
    ['investment','Investment',[['kind','My own songbook','It grows each time, and it can be printed and taken along.'],['trap','A streak I can lose','Miss one day, and thirty days are gone.']]]
  ];
  demos['hook-canvas']=root=>{
    const settings={trigger:'kind',action:'kind',reward:'kind',investment:'kind'};
    root.innerHTML=frame({title:'A habit you would thank someone for?',lead:'An app for learning the ukulele. Change one step at a time.',
      controls:hooks.map(([id,name,options])=>segments(id,name,options.map(([value,label])=>[value,label]),'kind')).join(''),body:split,foot:'Invented app. The four steps are Nir Eyal’s; the friendly and unfriendly versions are ours.'});
    bind(root,settings,()=>{
      const traps=hooks.filter(([id])=>settings[id]==='trap').length;
      const arc=(i)=>{const a0=(i*90-82)*Math.PI/180,a1=(i*90-8)*Math.PI/180,r=122,p=a=>`${(230+Math.cos(a)*r).toFixed(1)} ${(180+Math.sin(a)*r).toFixed(1)}`,bad=settings[hooks[i][0]]==='trap';return arrow(`M${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}`,bad?RUST:BLUE,bad?17:11,bad?'trap':'kind');};
      const small=(id,color)=>`<marker id="arrow-${id}" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${color}"/></marker>`;
      const labels=[[336,62],[336,314],[124,314],[124,62]];
      const uke=`<g transform="rotate(28)"><path d="M-22 26Q-34 56 0 60T22 26Q14 12 18 0Q12 -14 0 -14T-18 0Q-14 12 -22 26Z" fill="#d99a6c" stroke="${INK}" stroke-width="2.5"/>${dot(0,18,8)}${box(-5,-72,10,62,'#8a5a3c',INK,2)}${box(-8,-88,16,18,'#8a5a3c',INK,2)}${path('M-2 -72V44M2 -72V44',SAND,1)}</g>`;
      show(root,picture(460,370,`A loop of four steps. ${traps} of them work against the player.`,`<defs>${small('kind',BLUE)}${small('trap',RUST)}</defs><rect width="460" height="370" fill="${traps>2?'#fbeee2':'#f4f6fa'}"/>${[0,1,2,3].map(arc).join('')}${at(230,176,1,uke)}${hooks.map(([id,name],i)=>text(...labels[i],`${i+1} ${name.replace('Variable reward','Reward')}`,{size:16,anchor:i<2?'start':'end',fill:settings[id]==='trap'?'#8a3a05':INK})).join('')}`),
        `<h3>${['A habit that ends well','Mostly friendly, with one hook left','Two hooks. Who gains from them?','It is hard to leave, and hard to play','A trap'][traps]}</h3>${facts(hooks.map(([id,name,options])=>[name,options.find(([v])=>v===settings[id])[2]]))}<p style="margin-top:14px"><strong>The test:</strong> ${traps?'would you show this drawing to the people who use it?':'you could print this drawing on the back of the box.'}</p>`);
    });
  };

  /* 9. Lead users */
  const wheel=(x,y,r)=>dot(x,y,r,'none',`stroke="${INK}" stroke-width="5"`)+dot(x,y,3);
  const bike=stage=>{
    const frameColour=[GREY,GREY,RUST,BLUE,'#3f7d62'][stage];
    const base=wheel(-70,0,36)+(stage<2?wheel(76,0,36)+path('M-70 0L-34 -58H40L4 0H-70M4 0L-38 -66M40 -58L76 0M40 -58L36 -84H56',frameColour,6)+path('M-52 -68H-24',INK,8):wheel(130,6,24)+path('M-70 0L-34 -58H30L4 0H-70M4 0L-38 -66M30 -58L44 4H130M30 -58L26 -90H46',frameColour,6)+path('M-52 -68H-24',INK,8));
    return base+[ '',
      at(73,-76,.42,person('child',{mood:'happy',pose:'up'}))+box(46,-104,54,36,'#c9a57e')+path('M46 -92H100M46 -80H100M60 -68L58 -58M88 -68L66 -58',INK,2),
      box(48,-46,92,44,'#c9a57e')+path('M48 -31H140M48 -17H140',INK,2)+at(84,-14,.48,person('child',{mood:'surprised',pose:'up'})),
      `<path d="M46 -48H146L136 0H56Z" fill="${SAND}" stroke="${INK}" stroke-width="2.5"/>`+at(78,-14,.46,person('child',{mood:'happy'}))+at(110,-14,.46,person('child',{mood:'happy',pose:'up'})),
      `<path d="M46 -48H146L136 0H56Z" fill="${SAND}" stroke="${INK}" stroke-width="2.5"/><path d="M50 -48Q52 -108 96 -108T142 -48" fill="#cfe3ee" stroke="${INK}" stroke-width="2.5"/>`+at(96,-14,.44,person('child',{mood:'happy'}))+box(-26,-34,28,16,INK)
    ][stage];
  };
  const adoption=[
    ['Today, for most people','A bicycle for one','Nobody is asking for anything else. In an interview people would tell you that bicycles are fine.',0],
    ['A few people cannot wait','A crate and some string','Dina has two children, no car, and a hill. The crate is dangerous, and still better than the bus.',.06],
    ['They improve it','The crate moves down, between the wheels','Lower weight, longer frame. Dina and a welder make three, and sell two of them to friends.',.16],
    ['Somebody joins in','A small company builds it with them','The hard question is no longer “would it work?” Now it is “would my sister buy one?”',.3],
    ['Years later','You see one outside every nursery','Rain cover, motor, child seats. Most owners would never have tied a crate to a bicycle.',.62]
  ];
  demos['lead-users']=root=>{
    const settings={stage:1};
    root.innerHTML=frame({title:'Who is already living in the future?',lead:'Drag from today to everyday use.',controls:range('stage','Step',1,5,1),body:split,foot:'An invented story, simplified. It is not the documented history of the cargo bicycle.'});
    bind(root,settings,()=>{
      const n=settings.stage-1,[when,title,words,t]=adoption[n];
      const X=v=>50+v*560,Y=v=>112-96*Math.exp(-Math.pow((v-.56)/.2,2)/2);
      let d='';for(let k=0;k<=50;k++)d+=`${k?'L':'M'}${X(k/50).toFixed(1)} ${Y(k/50).toFixed(1)}`;
      show(root,picture(660,400,`${when}: ${title}`,wall(660,250,216)+at(290,180,1.25,bike(n))+at(120,218,1.05,person(n===0?'olav':'noor',{pose:n===1?'think':'down',mood:n?'happy':'calm'}))+`<rect y="250" width="660" height="150" fill="#fff"/>${at(0,262,1,`<path d="${d}V112H50Z" fill="${PALE}"/><rect x="${X(.2)}" y="4" width="28" height="108" fill="#fff"/>${path('M50 112H610',INK,2)}${text(X(.07),132,'lead users',{size:14})}${text(X(.2)+14,132,'gap',{size:14,fill:'#8a3a05'})}${text(X(.56),132,'most people',{size:14})}${n?dot(X(t),Y(t),10,BLUE,'stroke="#fff" stroke-width="3"'):''}`)}`),
        `<p class="eyebrow">${when}</p><h3>${title}</h3><p>${words}</p>`);
    });
  };

  /* 10. Future user */
  const future=[
    ['Meet today’s user','Maja is 34 today. Your product will be ready in twelve years, and Maja will be 46 by then.'],
    ['Ask what 22 was like','Maja at 22 shared a flat, moved every year, and paid with cash. This shows what belongs to being young.'],
    ['Meet someone who is 22 now','Leo shares a flat too, and also moves every year. But Leo repairs clothes, and has never owned a printer.'],
    ['Draw the person who does not exist yet','At 34, Leo may live like Maja does now, with a lease and little time. The habit of repairing may still be there.']
  ];
  demos['future-user']=root=>{
    const settings={step:'0'};
    root.innerHTML=frame({title:'Who will be 34 in twelve years?',lead:'Compare two people at the same age, one step at a time.',
      controls:segments('step','Step',future.map(([name],i)=>[i,`${i+1}. ${name}`]),0),body:split,foot:'Invented people. The dashed person is a guess with reasons, not a forecast.'});
    bind(root,settings,()=>{
      const n=Number(settings.step);
      const tag=(x,y,words,kind)=>at(x,y,1,box(0,0,136,25,kind==='age'?PALE:MINT,kind==='age'?BLUE:'#3f7d62',1.5,12)+text(68,17,words,{size:13}));
      const card=(x,y,who,name,sub,tags,visible,guess)=>`<g opacity="${visible?1:.14}" class="move">${box(x,y,290,164,'#fff',INK,2.5,9,guess?'stroke-dasharray="8 6"':'')}${at(x+62,y+154,.93,person(who,{mood:'happy'}))}${text(x+134,y+30,name,{size:17,anchor:'start'})}${text(x+134,y+50,sub,{size:13,anchor:'start',fill:'#646a7e',weight:500})}${tags.map(([w,k],i)=>tag(x+134,y+64+i*31,w,k)).join('')}</g>`;
      show(root,picture(660,400,`${future[n][0]}. ${future[n][1]}`,`<rect width="660" height="400" fill="#eef0f8"/>${text(163,22,'22 years old',{size:15})}${text(497,22,'34 years old',{size:15})}`
        +card(18,34,'maja','Maja, then','twelve years ago',[['shares a flat','age'],['moves every year','age'],['pays with cash','gen']],n>=1)+card(352,34,'maja','Maja, now','today',[['has a lease','age'],['little time','age'],['keeps every receipt','gen']],true)
        +card(18,220,'leo','Leo, now','today',[['shares a flat','age'],['moves every year','age'],['repairs clothes','gen']],n>=2)+card(352,220,'leo','Leo, later','in twelve years',[['has a lease?','age'],['little time?','age'],['still repairs?','gen']],n>=3,true)),
        `<h3>${future[n][0]}</h3><p>${future[n][1]}</p>${facts([['<span style="color:#3438a7">Blue</span>','Belongs to the age. Both have it at 22.'],['<span style="color:#2d6a50">Green</span>','Belongs to the generation, perhaps. It may follow the person.']])}`);
    });
  };

  /* 11. Stakeholder map: [who, name, relations x/y, power–interest x/y, affected x/y, note] */
  const actors=[
    ['sam','Sam, resident',[300,190],[596,335],[330,166],'Washes for four people. Hears about the plan last.'],
    ['iris','Iris, resident',[190,290],[516,292],[412,206],'Has lived here for 41 years. Knows why the last list failed.'],
    ['olav','Olav, caretaker',[410,290],[450,160],[248,206],'Repairs the machines, and answers the angry notes.'],
    ['noor','Noor, company',[500,130],[580,130],[474,318],'Can say yes. Has never been in the basement.'],
    ['child','Children in the yard',[110,140],[432,332],[170,262],'Not asked. They play under the window with the dryer vent.'],
    ['supplier','Machine supplier',[584,250],[230,150],[574,190],'Owns the service contract. Interested once a year.']
  ];
  demos['stakeholder-map']=root=>{
    const settings={view:'ties'};
    root.innerHTML=frame({title:'Who is this really about?',lead:'Move the same six figures between three maps.',
      controls:segments('view','Map',[['ties','Who is connected?'],['power','Who has power?'],['hit','Who lives with the result?']],'ties'),body:split,foot:story});
    const column={ties:2,power:3,hit:4};
    root.querySelector('[data-stage]').innerHTML=picture(660,390,'Six people around the laundry room plan',`<rect width="660" height="390" fill="#f4f5fb"/><g data-ground></g>${actors.map(([who,name],i)=>`<g class="move" data-actor="${i}"><ellipse cx="0" cy="0" rx="30" ry="8" fill="${GREY}" opacity=".5"/>${at(0,0,.66,person(who,{mood:who==='noor'?'happy':'calm'}))}${text(0,24,name,{size:13})}</g>`).join('')}`);
    bind(root,settings,()=>{
      const col=column[settings.view],pos=i=>actors[i][col];
      const tie=(a,b,color,dash)=>{const [x,y]=pos(a),[u,v]=pos(b);return path(`M${x} ${y-10}L${u} ${v-10}`,color,3.5,'none',dash?'stroke-dasharray="3 9"':'');};
      const label=(x,y,words,anchor='middle')=>text(x,y,words,{size:14,fill:'#646a7e',anchor});
      root.querySelector('[data-ground]').innerHTML={
        ties:tie(0,1,'#3f7d62')+tie(1,2,'#3f7d62')+tie(0,2,RUST)+tie(2,3,'#3f7d62')+tie(3,5,'#3f7d62')+tie(2,5,RUST)+tie(0,3,GREY,true)+tie(4,0,GREY,true)+at(20,330,1,path('M0 0H34','#3f7d62',4)+label(42,5,'work well','start')+path('M0 22H34',RUST,4)+label(42,27,'friction','start')+path('M0 44H34',GREY,4,'none','stroke-dasharray="3 9"')+label(42,49,'never speak','start')),
        power:path('M90 20V360H640',INK,2)+path('M365 20V360M90 190H640','#c3c7e6',2)+`<rect x="367" y="192" width="272" height="167" fill="${SAND}" opacity=".45"/>`+label(110,40,'high power','start')+label(98,350,'low power','start')+label(110,380,'little interest','start')+label(636,380,'great interest','end'),
        hit:[190,140,90].map((r,i)=>`<ellipse cx="330" cy="180" rx="${r*1.62}" ry="${r*.92}" fill="${['#e9ebf6','#d5d9f2',SAND][i]}"/>`).join('')+label(330,253,'every week')+label(330,300,'now and then')+label(330,346,'almost never')
      }[settings.view];
      actors.forEach((_,i)=>{const [x,y]=pos(i);root.querySelector(`[data-actor="${i}"]`).style.transform=`translate(${x}px,${y}px)`;});
      const [title,words]={ties:['Olav is in the middle of everything','Most lines meet at the caretaker, who has friction on two sides. Sam and the company never speak directly.'],power:['The yellow corner is easy to forget','The usual advice is to look after the top right corner. But Sam, Iris, and the children are at the bottom: they care the most and decide the least.'],hit:['Turn the map around','Put the people who live with the result in the centre. The person who signs the contract is now far out.']}[settings.view];
      root.querySelector('[data-side]').innerHTML=`<h3>${title}</h3><p>${words}</p>${facts([0,3,4].map(i=>[actors[i][1].split(',')[0],actors[i][5]]))}`;
    });
  };

  /* 12. Point of view */
  const insights=[
    ['The basket','Sam needs to know whether a machine is free before going down, because the trip with the basket is worse than the waiting.',
      ['build an app that shows free machines','let Sam know about a free machine before picking up the basket','make laundry better'],['An app. That is the only answer.','A lamp in the stairwell. A flag in the yard. A neighbour’s text. A hoist, so the trip does not matter.','Softer towels? Cheaper soap? A new building?']],
    ['The notes','Iris needs a friendly way to ask, because writing an angry note feels safer than knocking on a door.',
      ['write politer notes','make it easy to ask a neighbour for something small','make people nicer'],['A note, with a smiley on it.','A board with names and faces. A shared pot of coffee. A “please move my wash” peg.','Where would you even begin?']],
    ['The hour','Noor needs washing to happen in the background, because the best hour of the evening is the one it takes.',
      ['make the machine twelve minutes faster','give people back the hour they spend waiting','give people more free time'],['A new machine. The hour becomes 48 minutes.','Something good to do there. A delayed start. Someone who moves it on. Washing while asleep.','Shorter working days? Fewer clothes? Everything counts.']]
  ];
  demos['point-of-view']=root=>{
    const settings={insight:'0',width:'1'};
    root.innerHTML=frame({title:'How wide should the question be?',lead:'Start from what you learned about one person, and open the door.',
      controls:segments('insight','Insight',insights.map(([name],i)=>[i,name]),0)+segments('width','Question',[[0,'Narrow'],[1,'Just open enough'],[2,'Wide']],1),body:split,foot:story});
    bind(root,settings,()=>{
      const n=Number(settings.insight),w=Number(settings.width),[,pov,questions,answers]=insights[n],who=['sam','iris','noor'][n];
      const scene=wall(560,340,280)+(w===2?`<rect width="560" height="340" fill="#dcebf5"/><path d="M0 230Q140 190 290 226T560 210V340H0Z" fill="#b9d8c4"/>`+path('M300 340Q320 290 290 262T330 228M320 300Q400 290 470 236M300 290Q190 286 88 216','#f4f5fb',9)+[[470,226,'?'],[86,206,'?'],[332,216,'?']].map(([x,y,s])=>text(x,y,s,{size:30})).join('')
        :box(300,60,150,220,'#8b7355')+(w===0?box(300,60,150,220,'#c9a57e')+dot(428,176,6)+dot(374,150,9,INK)+path('M374 150V170',INK,8)+dot(374,150,4,SAND)
          :`<path d="M300 60H450V280H300Z" fill="#dcebf5"/><path d="M300 230Q370 200 450 226V280H300Z" fill="#b9d8c4"/>`+lamp(334,110,true,10)+path('M372 140V96H402L394 106L402 116H372',RUST,3,SAND)+box(396,150,34,28,'#fff')+path('M396 150L413 166L430 150',INK,2)+at(330,250,.62,basket())+`<path d="M450 60L510 34V306L450 280Z" fill="#c9a57e" stroke="${INK}" stroke-width="2.5"/>`+dot(462,176,5)+box(300,60,150,220,'none')));
      show(root,picture(560,340,['A closed door with a keyhole','An open door with several ideas behind it','An endless landscape with question marks'][w],scene+at(170,302,1.35,person(who,{pose:w===1?'up':'think',mood:['tired','happy','surprised'][w]}))),
        `<p class="eyebrow">Point of view</p><p style="color:var(--text)">${pov}</p><p class="eyebrow">How might we…</p><h3>…${questions[w]}?</h3><p><strong>${['One answer','Many answers, all about this','Any answer at all'][w]}.</strong> ${answers[w]}</p>`);
    });
  };

  /* 13. Nine windows */
  const small=body=>`<rect width="200" height="130" fill="#f4f5fb"/>${body}`;
  const water=(y,h=10)=>path(`M10 ${y}q15 -${h} 30 0t30 0t30 0t30 0t30 0t30 0`,'#6f93d6',3);
  const windows=[
    ['River and village','Washing was a place to meet, and a full day’s work. Water, soap, and strong arms were shared.',water(104)+water(118)+path('M0 88Q60 70 110 86T200 80',INK,2)+at(60,96,.5,person('iris',{pose:'reach'}))+at(130,96,.5,at(0,0,[-1,1],person('noor',{pose:'reach'})))+box(20,34,30,28,'#fff')+path('M15 36L35 18L55 36',RUST,3,RUST)],
    ['The laundry room','One basement, forty households, and a list on the wall. Most complaints belong in this window and not in the machine.',path('M0 108H200',INK,2)+at(20,54,.58,machine({busy:true}))+at(70,54,.58,machine())+box(132,30,38,48)+times(3,i=>path(`M139 ${44+i*10}H163`,BLUE,2.5))],
    ['A shared building','Tools, washing, and parcels could share one service. Then the room is about sharing, and washing is one part of it.',box(24,24,152,92,'#cfd4ec')+path('M24 70H176M100 24V116',INK,2)+lamp(62,46,true,8)+at(118,34,.42,basket())+box(44,84,34,24,'#c9a57e')+path('M61 84V108',INK,1.5)+at(138,112,.24,person('sam'))],
    ['Washtub','It needed no manual, and a whole day. You could see exactly how clean the clothes were.',`<path d="M50 58H150L138 108H62Z" fill="#c9a57e" stroke="${INK}" stroke-width="2.5"/>`+path('M54 74H146M58 92H142',INK,2)+dot(78,50,9,'#fff',`stroke="${GREY}" stroke-width="2"`)+dot(98,46,12,'#fff',`stroke="${GREY}" stroke-width="2"`)+dot(120,51,8,'#fff',`stroke="${GREY}" stroke-width="2"`)],
    ['Washing machine','The thing we were asked to improve. It works well. The problem may be in another window.',at(63,18,1,machine({busy:true}))],
    ['Washing without water?','Air, or a cloth that stays clean for longer. This is a guess to think with, and not a prediction.',path('M70 34L88 24Q100 34 112 24L130 34L146 54L130 64L126 56V108H74V56L70 64L54 54Z',INK,2.5,MINT)+path('M20 46q10 -8 20 0t20 0M150 84q10 -8 20 0t20 0M16 84q10 -8 20 0',GREY,3)],
    ['Board and brush','The part that wore out first was the hand.',box(74,18,52,94,'#c9a57e')+times(6,i=>path(`M82 ${36+i*12}H118`,INK,3))+box(136,72,44,16,RUST)+path('M142 88V98M150 88V98M158 88V98M166 88V98M174 88V98',INK,2)],
    ['Drum and door','The round window is the only part that tells you what is going on, and only when you stand in front of it.',dot(100,65,46,'#fff',`stroke="${INK}" stroke-width="4"`)+dot(100,65,34,PALE,`stroke="${INK}" stroke-width="2"`)+times(8,i=>dot(100+Math.cos(i*.785)*24,65+Math.sin(i*.785)*24,2.5))+box(142,56,12,20)],
    ['Sensor','A small part that already knows when the wash is done. It could tell the stairwell, and not only the display.',box(74,44,52,42,BLUE)+times(4,i=>path(`M${82+i*12} 44V32M${82+i*12} 86V98`,INK,3))+path('M136 52Q148 65 136 78M148 44Q166 65 148 86',RUST,3)+dot(100,65,6,SAND)]
  ];
  demos['nine-windows']=root=>{
    const cell=i=>`<button type="button" data-window="${i}" aria-pressed="${i===4}"><svg viewBox="0 0 200 130" aria-hidden="true">${small(windows[i][2])}</svg><span>${windows[i][0]}</span></button>`;
    root.innerHTML=frame({title:'Look past the middle window.',lead:'Open each window and ask: could the problem be solved here?',
      body:`<div class="window-grid"><b class="corner"></b><b class="top">Past</b><b class="top">Now</b><b class="top">Later</b><div class="scene-tiles">${['Around it','The thing itself','Its parts'].map((row,r)=>`<b>${row}</b>${[0,1,2].map(c=>cell(r*3+c)).join('')}`).join('')}</div></div>${reading}`,foot:'Simplified history, for thinking with. The later column is invented.'});
    const buttons=[...root.querySelectorAll('[data-window]')];
    const open=i=>{buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));say(root,windows[i][0],windows[i][1]);};
    buttons.forEach((b,i)=>b.addEventListener('click',()=>open(i)));open(4);
  };

  /* 14. Brainstorming */
  const spark=(name,body)=>[name,body];
  const pulley=(x=60)=>dot(x,20,9,'#fff',`stroke="${INK}" stroke-width="2.5"`)+path(`M${x-9} 20V56M${x+9} 20V74`,INK,2)+at(x-24,56,.46,basket());
  const rounds=[
    ['Empty your head','How do we get a heavy basket up four floors?','Everyone thought of these on the way here. Get them out quickly, so that they stop blocking the door.',[
      spark('A lift',box(34,10,52,78,'#fff')+path('M60 10V88M50 28L60 18L70 28',INK,2)+at(44,64,.5,basket())),
      spark('Wheels',at(34,28,.8,basket())+dot(46,74,8,'#fff',`stroke="${INK}" stroke-width="3"`)+dot(74,74,8,'#fff',`stroke="${INK}" stroke-width="3"`)),
      spark('Smaller loads',[0,1,2].map(i=>at(12+i*36,48,.42,basket())).join(''))]],
    ['Turn it upside down','How do we make the trip as awful as possible?','Bad ideas are easy and fun. Now flip each one.',[
      spark('No landing to rest on → a shelf at each floor',path('M16 84V60H46V36H76V12H104',INK,3)+box(50,52,40,6,SAND)+at(58,30,.38,basket())),
      spark('Turn off the light → light that walks with you',path('M60 8V22',INK,2)+dot(60,30,9,SAND,`stroke="${INK}" stroke-width="2"`)+`<path d="M50 40L26 88H94L70 40Z" fill="${SAND}" opacity=".6"/>`+at(60,88,.32,person('sam',{pose:'hold'}))),
      spark('Add stones → leave the water behind',at(34,40,.8,basket())+path('M40 82v8M58 84v8M76 82v8','#6f93d6',4))]],
    ['Borrow another job','How would a climber, a theatre, or a post office do it?','A new profession brings its own tools. You do not have to know much about it.',[
      spark('Climber: a rope and a pulley',pulley()),
      spark('Theatre: a counterweight',dot(60,16,8,'#fff',`stroke="${INK}" stroke-width="2.5"`)+path('M52 16V38M68 16V54',INK,2)+at(26,40,.42,basket())+box(60,54,20,30,GREY)),
      spark('Post office: hand it on, floor by floor',[0,1].map(i=>at(28+i*62,88,.42,at(0,0,[i?-1:1,1],person(i?'iris':'olav',{pose:'reach'})))).join('')+at(48,38,.34,basket()))]],
    ['Go deeper into one','How many ways are there to use a pulley?','Choose the idea with the most energy, and ask for five more of exactly that kind. The later ones are often better.',[
      spark('In the stairwell',path('M14 84V64H34V44H54',INK,3)+pulley(84)),
      spark('Outside, by the window',box(10,12,40,74,'#cfd4ec')+box(18,24,20,18,'#fff')+path('M50 16H82',INK,3)+at(12,0,1,pulley(66))),
      spark('Driven by someone walking down',pulley(82)+at(28,88,.42,person('sam',{legs:'walk'}))+path('M30 40Q60 6 74 18',INK,2)),
      spark('For bicycles and prams too',dot(34,66,12,'none',`stroke="${INK}" stroke-width="3"`)+dot(76,66,12,'none',`stroke="${INK}" stroke-width="3"`)+path('M34 66L48 44H68L76 66M55 44V10',INK,3)),
      spark('A shared one, with a bell',pulley()+path('M88 44Q90 26 100 26T112 44ZM100 26V20',INK,2.5,SAND))]]
  ];
  demos.brainstorming=root=>{
    const settings={round:'0'};
    root.innerHTML=frame({title:'The good ones come later.',lead:'Go through four rounds. Each one asks the question in another way.',
      controls:segments('round','Round',rounds.map(([name],i)=>[i,`${i+1}. ${name}`]),0),body:`<div class="scene-side" data-side aria-live="polite" style="margin-bottom:16px"></div><div class="spark-wall" data-wall></div>`,foot:story});
    bind(root,settings,()=>{
      const n=Number(settings.round);
      root.querySelector('[data-side]').innerHTML=`<h3>${rounds[n][1]}</h3><p>${rounds[n][2]}</p>`;
      root.querySelector('[data-wall]').innerHTML=rounds.slice(0,n+1).map(([name,,,ideas],r)=>`<section data-now="${r===n}" aria-label="${name}"><h4>${r+1}. ${name}</h4><ul>${ideas.map(([label,body])=>`<li><svg viewBox="0 0 120 96" aria-hidden="true">${body}</svg><span>${label}</span></li>`).join('')}</ul></section>`).reverse().join('');
    });
  };

  /* 15. SCAMPER */
  const big=(x,y,s=2.4,o)=>at(x,y,s,basket(o));
  const verbs=[
    ['S','Substitute','What could it be made of, or who could carry it?','A net instead of a box','It weighs almost nothing and drips dry on the way.',path('M140 110Q230 70 320 110',INK,5)+`<path d="M140 110Q150 230 230 236T320 110Q230 150 140 110Z" fill="${PALE}" stroke="${INK}" stroke-width="3"/>`+times(6,i=>path(`M${156+i*28} ${124+[0,8,10,10,6,-2][i]}L${178+i*18} ${222-Math.abs(i-2.5)*8}`,INK,1.5))+times(3,i=>path(`M${150+i*14} ${150+i*30}Q230 ${180+i*28} ${310-i*14} ${150+i*30}`,INK,1.5))+path('M160 104Q230 20 300 104',INK,4)],
    ['C','Combine','What could it be joined with?','A basket that is also a folding board','Carry it down, turn the lid over, fold on top of it.',big(150,128)+box(120,96,214,20,'#c9a57e')+box(170,70,70,24,'#c4c9f0')+box(176,50,58,20,RUST)+path('M176 116V126M280 116V126',INK,4)],
    ['A','Adapt','Who else carries heavy things up stairs?','A hiker’s back-frame','Straps and a hip belt move the weight away from the arms.',at(200,262,1.55,person('sam',{legs:'walk',mood:'happy',pose:'hips'}))+at(84,104,1.35,basket())+path('M172 92V176M172 110Q196 104 206 122',INK,5)],
    ['M','Modify','What if it were taller, flatter, louder, or slower?','Tall and narrow','It fits beside the body, so you can see the steps again.',`<path d="M190 60H270L262 246H198Z" fill="${SAND}" stroke="${INK}" stroke-width="3"/>`+path('M194 96H266M195 132H265M196 168H264M197 204H263M212 60L216 246M248 60L244 246',INK,1.8)+path('M194 60Q200 34 218 46Q230 22 246 44Q264 36 266 60Z',INK,3,'#c4c9f0')+path('M300 66V240M292 78L300 66L308 78M292 228L300 240L308 228',GREY,3)],
    ['P','Put to other uses','What else could it do on the other six days?','A bed for a cat, a sledge, a drum','If it is useful all week, it earns its place in a small flat.',big(150,150,2.4,{full:false})+`<path d="M172 152Q170 104 196 108L200 84L218 102H244L262 84L264 112Q292 116 288 152Z" fill="${RUST}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`+path('M214 124Q220 130 226 124M240 124Q246 130 252 124M230 134L233 138L236 134',INK,2.5)+text(318,96,'z z',{size:24,fill:'#646a7e'})],
    ['E','Eliminate','What happens without it?','No basket at all','The washing bag goes into the machine with the clothes. Nothing empty to carry back.',at(84,72,1.9,machine({busy:true}))+`<path d="M290 130Q262 240 300 246H356Q394 240 366 130Q328 146 290 130Z" fill="#c4c9f0" stroke="${INK}" stroke-width="3"/>`+path('M292 130Q328 108 364 130M328 114V84',INK,3)+arrow('M286 190Q262 200 240 184',BLUE,4,'eliminate')],
    ['R','Rearrange','What if the order or the direction changed?','Sort first, carry later','Three small bags hang by the bed. Take only the one that is full.',path('M96 66H364',INK,6)+[[110,'light',PALE],[196,'dark',GREY],[282,'wool',MINT]].map(([x,w,f],i)=>path(`M${x+14} 66V92M${x+56} 66V92`,INK,3)+`<path d="M${x} 92H${x+70}L${x+62} ${[196,232,170][i]}H${x+8}Z" fill="${f}" stroke="${INK}" stroke-width="3"/>`+text(x+35,130,w,{size:16})).join('')]
  ];
  demos.scamper=root=>{
    const settings={verb:'0'};
    root.innerHTML=frame({title:'Seven ways to change a laundry basket.',lead:'Pick a letter. Then try the same question on something on your own table.',
      controls:segments('verb','Letter',verbs.map(([letter,name],i)=>[i,`<b>${letter}</b> ${name}`]),0),body:split,foot:story});
    bind(root,settings,()=>{const [,name,question,idea,why,body]=verbs[Number(settings.verb)];show(root,picture(460,300,`${name}: ${idea}`,arrowhead('eliminate',BLUE)+wall(460,300,262)+body+at(18,18,.62,basket())+text(38,62,'before',{size:12,fill:'#646a7e'})),`<p class="eyebrow">${name}</p><h3>${question}</h3><p><strong>${idea}.</strong> ${why}</p>`);});
  };

  /* 16. Sort, vote, choose: [idea, group, fun votes, useful votes, effort 0–1, effect 0–1] */
  const ideas=[['Lamp on stairs',0,2,5,.22,.9],['Phone alert',0,1,3,.66,.74],['Flag in the yard',0,3,1,.05,.4],['Webcam',0,1,0,.56,.52],['Basket hoist',1,5,4,.94,.93],['Wheels',1,0,2,.32,.46],['Shelf on landings',1,0,3,.05,.7],['Disco ball',2,6,0,.46,.1],['Good bench',2,1,2,.31,.62],['Coffee on Tuesdays',2,4,1,.36,.28],['Name pegs',3,1,3,.05,.55],['Kinder notes',3,0,0,.05,.16]];
  const groupNames=['Know when it is free','Carry less','Make it a nice place','Talk to each other'];
  demos['sorting-ideas']=root=>{
    const settings={step:'wall',vote:'useful'};
    root.innerHTML=frame({title:'From a wall of notes to a choice.',lead:'Go through the steps, and change what a vote means.',
      controls:segments('step','Step',[['wall','1. Everything'],['groups','2. Groups'],['votes','3. Votes'],['plane','4. Effort and effect']],'wall')+segments('vote','A vote means',[['fun','“I like this one”'],['useful','“This would help Sam”']],'useful'),body:split,foot:story+' Votes and positions are made up.'});
    root.querySelector('[data-stage]').innerHTML=picture(720,440,'Twelve notes with ideas',`<rect width="720" height="440" fill="#eef0f8"/><g data-ground></g>${ideas.map(([name],i)=>`<g class="move" data-idea="${i}">${box(0,0,142,48,SAND,INK,1.5,2)}${text(71,21,name,{size:14})}<g data-dots></g></g>`).join('')}`);
    bind(root,settings,()=>{
      const {step,vote}=settings,votes=i=>ideas[i][vote==='fun'?2:3],most=Math.max(...ideas.map((_,i)=>votes(i)));
      const place=i=>{
        if(step==='wall')return [18+(i%4)*176+((i*37)%21),28+Math.floor(i/4)*136+((i*53)%46)];
        if(step==='plane')return [52+ideas[i][4]*530,372-ideas[i][5]*350];
        const g=ideas[i][1],k=ideas.slice(0,i).filter(x=>x[1]===g).length;return [22+g*177,66+k*66];
      };
      root.querySelector('[data-ground]').innerHTML=step==='wall'?'':step==='plane'?path('M56 14V424H710',INK,2)+`<rect x="58" y="14" width="318" height="204" fill="#d5ecdf"/>`+text(70,34,'start here',{size:14,anchor:'start',fill:'#2d6a50'})+text(62,416,'little effect',{size:14,anchor:'start',fill:'#646a7e'})+text(706,416,'much effort',{size:14,anchor:'end',fill:'#646a7e'})+text(706,34,'much effect',{size:14,anchor:'end',fill:'#646a7e'})
        :groupNames.map((name,g)=>box(12+g*177,18,164,340,'#fff',GREY,1.5,8)+text(94+g*177,46,name,{size:14})).join('');
      ideas.forEach((_,i)=>{
        const [x,y]=place(i),el=root.querySelector(`[data-idea="${i}"]`),top=(step==='votes'||step==='plane')&&votes(i)===most;
        el.style.transform=`translate(${x}px,${y}px) scale(${step==='plane'?.8:1})`;el.querySelector('rect').setAttribute('stroke-width',top?4:1.5);
        el.querySelector('[data-dots]').innerHTML=step==='votes'||step==='plane'?times(votes(i),k=>dot(71+(k-(votes(i)-1)/2)*13,36,4.5,RUST)):'';
      });
      const fun=vote==='fun',copy={
        wall:['Twelve ideas, all equally loud','Nothing is compared yet. Read them aloud once, so that everybody knows what each note means.'],
        groups:['Four things people wanted','The names came after the sorting. “Good bench” moved twice before it stayed, and that talk was worth more than the group.'],
        votes:fun?['The disco ball wins','It is fun, and it is what this group likes. It does not say anything about what Sam needs.']:['The lamp wins','The same people and the same notes, with another question. Decide what a vote means before you hand out dots.'],
        plane:fun?['The favourite does very little','The disco ball stands at the bottom. Keep it, because it says something about wanting a nicer room. But do not start there.']:['Start with the lamp, and keep the hoist','The lamp gives a lot for a little. The hoist gives more, but it needs money and permission, so test a small part of it first.']
      }[step];
      root.querySelector('[data-side]').innerHTML=`<h3>${copy[0]}</h3><p>${copy[1]}</p>`;
    });
  };

  /* 17. Maps */
  const node=(x,y,words,{w=112,fill='#fff',color=INK,size=14,h=34}={})=>box(x-w/2,y-h/2,w,h,fill,color,2,h/2)+text(x,y+5,words,{size});
  const mapKinds={
    mind:['Mind map','What is there?','One topic in the middle, and everything you can think of around it. It took four minutes. But “queues” and “angry notes” sit on two branches, and nothing says that one causes the other.',
      ()=>{const arms=[[130,90,'People',[['residents',58,34],['caretaker',46,140]]],[530,90,'Machines',[['two washers',604,34],['one dryer',614,140]]],[130,290,'Trouble',[['queues',46,250],['angry notes',62,346]]],[530,290,'The room',[['cold',614,250],['one chair',604,346]]]];
        return arms.map(([x,y,name,leaves],i)=>path(`M330 190Q${(330+x)/2} ${y} ${x} ${y}`,[BLUE,RUST,'#6b4a9e','#3f7d62'][i],6)+leaves.map(([w,a,b])=>path(`M${x} ${y}L${a} ${b}`,GREY,2.5)+text(a,b+(b<y?-6:18),w,{size:14})).join('')+node(x,y,name,{w:100})).join('')+node(330,190,'Laundry room',{w:150,h:46,fill:SAND,size:16});}],
    concept:['Concept map','How does it hang together?','Every line has words on it, so you can read it aloud: “The list promises a time.” Here the team found out that nobody agrees on who owns the list.',
      ()=>{const link=(a,b,c,d,words,x,y)=>arrow(`M${a} ${b}L${c} ${d}`,GREY,2.5,'map')+`<rect x="${x-words.length*3.9}" y="${y-13}" width="${words.length*7.8}" height="19" fill="#fff"/>`+text(x,y+1,words,{size:13,fill:'#8a3a05'});
        return link(330,68,330,142,'share',330,104)+link(270,58,130,122,'write on',196,92)+link(130,162,266,180,'promises a time in',214,200)+link(400,58,546,122,'complain to',482,92)+link(546,162,400,182,'repairs',484,190)+link(120,166,146,286,'is ignored, so people write',138,238)+link(222,304,424,304,'end up with',322,304)+link(520,286,548,166,'is',538,232)
          +node(330,48,'Residents',{w:128,fill:SAND})+node(120,144,'The list')+node(330,164,'Machines',{w:128})+node(552,144,'Caretaker')+node(152,304,'Angry notes',{w:134})+node(506,304,'Olav',{w:100});}],
    system:['System map','What makes it change?','Follow the arrows round. Full machines make people book “just in case”, so machines are booked and empty, so there are fewer free times, so people book even more. The room gets fuller, and no more clothes are washed.',
      act=>{const P=[[330,54,'Few free times'],[540,170,'Worry'],[440,320,'Booking just in case'],[220,320,'Booked, but empty'],[120,170,'Longer queues']],W=[142,92,178,164,136];
        const loop=[['M408 62Q500 84 532 146'],['M546 192Q540 262 492 298'],['M346 330Q328 336 308 330'],['M168 298Q122 262 118 192'],['M130 146Q170 82 254 62']];
        return loop.map(([d],i)=>act&&i===1?arrow(d,'#3f9d74',2.5,'calm'):arrow(d,RUST,act?2.5:6,act?'thin':'loop')).join('')+P.map(([x,y,w],i)=>node(x,y,w,{w:W[i],fill:act?'#fff':'#ffeac0'})).join('')+text(330,190,act?'the circle slows down':'and round again',{size:16,fill:act?'#2d6a50':'#8a3a05'})+(act?lamp(330,146,true,15)+text(330,214,'people can see that a machine is free',{size:14,fill:'#2d6a50'}):'');}]
  };
  demos['thinking-maps']=root=>{
    const settings={kind:'mind',act:'no'};
    root.innerHTML=frame({title:'One room, three maps.',lead:'Each map answers another question about the same place.',
      controls:segments('kind','Map',Object.entries(mapKinds).map(([id,[name]])=>[id,name]),'mind')+segments('act','In the system map',[['no','As it is'],['yes','Add a lamp by the stairs']],'no'),body:split,foot:story});
    bind(root,settings,changed=>{
      if(changed==='act'&&settings.kind!=='system')root.querySelector('[data-option="system"]').click();
      const act=settings.kind==='system'&&settings.act==='yes',[name,question,words,draw]=mapKinds[settings.kind];
      const marker=(id,color,size)=>`<marker id="arrow-${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="${size}" markerHeight="${size}" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${color}"/></marker>`;
      show(root,picture(660,380,`${name}. ${words}`,`<defs>${marker('map',GREY,5)}${marker('loop',RUST,3)}${marker('thin',RUST,5)}${marker('calm','#3f9d74',5)}</defs><rect width="660" height="380" fill="#fff"/>${draw(act)}`),
        `<p class="eyebrow">${name}</p><h3>${act?'Where could a small change help?':question}</h3><p>${act?'The lamp does not add a machine. It makes people worry less, so fewer book “just in case”. One arrow changes, and the whole circle slows down. That is what we hope, and it still needs a test.':words}</p>`);
    });
  };

  /* 18. Bodystorming: a plan seen from above, and what the body meets on the way. */
  const walk=[[70,320],[70,196],[214,196],[214,96],[404,96],[404,214],[560,214]];
  const along=t=>{const lengths=walk.slice(1).map(([x,y],i)=>Math.hypot(x-walk[i][0],y-walk[i][1])),total=lengths.reduce((a,b)=>a+b);let left=t*total;for(let i=0;i<lengths.length;i++){if(left<=lengths[i]||i===lengths.length-1){const k=left/lengths[i];return {x:walk[i][0]+(walk[i+1][0]-walk[i][0])*k,y:walk[i][1]+(walk[i+1][1]-walk[i][1])*k,turn:Math.atan2(walk[i+1][1]-walk[i][1],walk[i+1][0]-walk[i][0])*180/Math.PI};}left-=lengths[i];}};
  const found=[[.17,'The light switch','Both hands are full. Iris presses it with an elbow, and nearly drops everything.',[70,214]],[.4,'The door','It opens towards you. You have to walk backwards with the basket, and there is a step behind you.',[214,132]],[.62,'The corner','The basket is wider than the person. It scrapes along the wall, at exactly the height of the booking list.',[404,96]],[.93,'The floor','There is nowhere to put the basket down, so it stands in front of the machine that Sam is trying to open.',[560,214]]];
  demos.bodystorming=root=>{
    const settings={how:'paper',way:0};
    root.innerHTML=frame({title:'Walk the plan.',lead:'Go from the stairs to the machine, first on paper and then with a full basket.',
      controls:segments('how','Try it',[['paper','On paper'],['body','With tape and a full basket']],'paper')+range('way','Walk',0,100,0,'%'),body:split,foot:story});
    bind(root,settings,changed=>{
      const body=settings.how==='body',t=settings.way/100,p=along(t),seen=body?found.filter(([k])=>t>=k):[],last=seen.at(-1);
      const line=(d)=>path(d,body?'#4c63d2':INK,body?7:3,'none',body?'stroke-dasharray="26 5"':'');
      const plan=`<rect width="660" height="370" fill="${body?'#efe6d8':'#fff'}"/>`+line('M20 346V150H150M120 346V240H150M150 150V240')+(body?'':'')+`<rect x="146" y="172" width="10" height="46" fill="${body?'#efe6d8':'#fff'}"/>`+line('M150 40H470V150H620V280H350V150H282M150 40V170M150 218V240M282 150V240H150')+times(5,i=>path(`M24 ${336-i*20}H116`,body?'#4c63d2':GREY,2))
        +[0,1].map(i=>body?box(584,164+i*56,34,50,'#c9a57e'):box(584,164+i*56,34,50,'#fff')+dot(601,189+i*56,12,PALE)).join('')+(body?text(601,302,'boxes',{size:13}):'')
        +path(`M${walk.map(q=>q.join(' ')).join('L')}`,GREY,2,'none','stroke-dasharray="4 7"')
        +seen.map(([,,,[x,y]])=>`<path d="M${x-22} ${y-22}l7 -13l8 9l9 -11l4 14l13 0l-7 12l9 11l-15 3l-1 14l-12 -8l-11 9l-2 -14l-14 -3l9 -10Z" fill="${SAND}" stroke="${RUST}" stroke-width="2"/>`).join('')
        +at(p.x,p.y,1,`<g transform="rotate(${p.turn})">${body?box(8,-23,27,46,SAND)+path('M15 -23V23M26 -23V23',INK,1.3):''}<ellipse rx="10" ry="18" fill="${RUST}" stroke="${INK}" stroke-width="2"/>${dot(0,0,9,'#2a2433')}${body?path('M4 -15L14 -18M4 15L14 18',RUST,6):''}</g>`);
      show(root,picture(660,370,body?`Taped floor plan. ${seen.length} problems found so far.`:'Floor plan on paper with a dotted route',plan),
        body?(last?`<p class="eyebrow">Problem ${seen.length} of 4</p><h3>${last[1]}</h3><p>${last[2]}</p>${seen.length===4?'<p><strong>Four problems in one minute.</strong> None of them could be seen on the drawing.</p>':'<p>Keep walking.</p>'}`:'<h3>Tape on the floor, boxes for machines</h3><p>Pick up the basket. It weighs ten kilos, and you cannot see your feet.</p>'):`<h3>${t>.95?'No problems found':'The plan looks fine'}</h3><p>${t>.95?'On paper the person is a dot, and a dot has no elbows. Now try it with the basket.':'Every opening is wide enough. The route is short, and all measurements follow the rules.'}</p>`);
    });
  };

  /* 19. Feedback capture grid */
  const cornerIcons={keep:path('M4 12L10 18L20 6','#2d6a50',3),change:path('M12 3V21M3 12H21',RUST,3),ask:text(12,19,'?',{size:20,fill:BLUE}),idea:path('M8 16Q3 12 5 7Q8 2 12 3Q18 3 19 8Q20 13 16 16V20H8Z','#8a6a00',2,SAND)};
  const corners=[['keep','What worked','Keep it.'],['change','What could be better','Change it.'],['ask','Questions','Find out.'],['idea','New ideas','Save them.']];
  const remarks=[
    ['“I saw it from the third floor. I didn’t have to go down!”','keep','This is what the lamp was for, so keep it whatever else you change.'],
    ['“Is it red when it’s free, or when it’s busy?”','ask','It is a question. But two people asked it, so the sign may need changing as well.'],
    ['“You should add a bell.”','idea','It is a solution, so it is an idea. Ask what the bell is for. Perhaps the light is easy to miss.'],
    ['“It shines right into my hallway at night.”','change','It has nothing to do with the purpose, and it could still get the lamp removed.'],
    ['“What happens when the bulb goes?”','ask','You do not know yet. Ask Olav, who will be the one to change it.'],
    ['“The tape is ugly, but I like that you can see how it works.”','keep','It is two remarks in one. Cut the note in half: the look goes under changes, and the openness is worth keeping.']
  ];
  demos['feedback-capture-grid']=(root,{announce})=>{
    let chosen=0;const placed={};
    root.innerHTML=frame({title:'Where does this remark belong?',lead:'Choose a remark, then a corner. The lamp has just had its first evening in the stairwell.',
      body:`<div class="feedback-layout"><ul class="feedback-quotes" data-quotes></ul><div class="feedback-corners" data-corners></div></div>${reading}`,foot:story});
    const render=()=>{
      root.querySelector('[data-quotes]').innerHTML=remarks.map(([words],i)=>`<li><button type="button" data-quote="${i}" aria-pressed="${i===chosen}" ${placed[i]?'data-done':''}>${words}</button></li>`).join('');
      root.querySelector('[data-corners]').innerHTML=corners.map(([id,name])=>`<section class="feedback-corner"><button type="button" data-corner="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${cornerIcons[id]}</svg>${name}</button><ul>${remarks.map(([words],i)=>placed[i]===id?`<li>${words}</li>`:'').join('')}</ul></section>`).join('');
      root.querySelectorAll('[data-quote]').forEach(b=>b.addEventListener('click',()=>{chosen=Number(b.dataset.quote);render();root.querySelector(`[data-quote="${chosen}"]`).focus();}));
      root.querySelectorAll('[data-corner]').forEach(b=>b.addEventListener('click',()=>{
        const corner=b.dataset.corner,[,usual,why]=remarks[chosen],name=corners.find(c=>c[0]===corner)[1],now=chosen;
        placed[now]=corner;const next=remarks.findIndex((_,i)=>!placed[i]);if(next>=0)chosen=next;render();
        const done=next<0?' All six are placed. Now take one thing from each corner into the next version.':'';
        say(root,corner===usual?`${name} fits`:`${name} is possible. We would say “${corners.find(c=>c[0]===usual)[1].toLowerCase()}”`,why+done);announce('Remark placed under '+name);
        root.querySelector(`[data-corner="${corner}"]`).focus();
      }));
    };
    render();say(root,'Six remarks from one test','Some of them can go in more than one corner. Talking about that is the useful part.');
  };

  /* Card sketches */
  const mini=(vb,body,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}">${body}</svg>`;
  Object.assign(sketches,{
    'design-thinking-cycle':dot(165,65,46,'none',`stroke="${GREY}" stroke-width="3"`)+times(6,i=>{const a=(i*60-90)*Math.PI/180;return dot(165+Math.cos(a)*46,65+Math.sin(a)*46,14,i===2?BLUE:'#fff',`stroke="${i===2?BLUE:INK}" stroke-width="2.5"`)+text(165+Math.cos(a)*46,70+Math.sin(a)*46,i+1,{size:14,fill:i===2?'#fff':INK});}),
    'groan-zone':`<path d="M30 65Q165 -46 300 65Q165 176 30 65Z" fill="#dfe3fa"/><rect x="136" y="12" width="60" height="106" rx="5" fill="${SAND}" opacity=".7"/>`+times(17,i=>dot(165+offset(i)*22,65+offset(i*3)*42,5,[BLUE,RUST,'#3f7d62'][i%3])),
    'prototype-path':path(bold.map((b,i)=>`${i?'L':'M'}${34+i*37} ${116-b}`).join(''),GREY,3)+bold.map((b,i)=>dot(34+i*37,116-b,i===3?11:7,i===3?RUST:'#fff',`stroke="${INK}" stroke-width="2.5"`)).join(''),
    'why-how-ladder':path('M130 6V126M200 6V126',INK,5)+times(5,i=>path(`M130 ${18+i*24}H200`,i===2?BLUE:GREY,i===2?8:5))+text(236,28,'why?',{size:17,anchor:'start'})+text(236,116,'how?',{size:17,anchor:'start'})+path('M220 40V14M213 21L220 14L227 21M220 92V120M213 113L220 120L227 113',INK,2.5),
    'empathy-map':path('M20 12L128 56M310 12L202 56M20 120L128 82M310 120L202 82',GREY,2.5)+dot(165,65,34,'#fff',`stroke="${INK}" stroke-width="2.5"`)+mini('-24 -156 50 60',person('sam'),138,30,54,62)+[['sees',58,68],['says',272,68],['thinks',165,20],['does',165,122]].map(([w,x,y])=>text(x,y,w,{size:15})).join(''),
    aeiou:['A','E','I','O','U'].map((l,i)=>dot(49+i*58,65,24,i===2?BLUE:'#fff',`stroke="${INK}" stroke-width="2.5"`)+text(49+i*58,73,l,{size:23,fill:i===2?'#fff':INK})).join(''),
    'jobs-to-be-done':flask(80,112,1)+path('M112 60H150M112 60L150 26M112 60L150 98',GREY,2.5)+mini('0 0 460 300',jobs[0][6],160,2,66,42)+mini('0 0 460 300',jobs[1][6],160,45,66,42)+mini('0 0 460 300',jobs[2][6],160,88,66,42),
    'hook-canvas':arrowhead('hook-card',BLUE)+times(4,i=>{const a=(i*90-80)*Math.PI/180,b=(i*90-14)*Math.PI/180;return `<path d="M${165+Math.cos(a)*46} ${65+Math.sin(a)*46}A46 46 0 0 1 ${165+Math.cos(b)*46} ${65+Math.sin(b)*46}" fill="none" stroke="${i===2?RUST:BLUE}" stroke-width="9"/>`;})+text(165,72,'×4',{size:20}),
    'lead-users':at(140,96,.72,bike(1)),
    'future-user':[[70,'maja','then'],[133,'maja','now'],[206,'leo','now'],[269,'leo','later']].map(([x,who,w],i)=>`<g opacity="${i===3?.45:1}">${at(x,108,.66,person(who))}</g>`+text(x,125,w,{size:12})).join('')+path('M170 14V118',GREY,2,'none','stroke-dasharray="5 5"'),
    'stakeholder-map':path('M165 62L70 36M165 62L262 32M165 62L88 106M165 62L250 104',GREY,3)+[[165,86,'sam'],[70,58,'iris'],[262,54,'noor'],[88,126,'child'],[250,126,'olav']].map(([x,y,w])=>at(x,y,.36,person(w))).join(''),
    'point-of-view':box(136,12,60,106,'#dcebf5')+`<path d="M196 12L230 2V128L196 118Z" fill="#c9a57e" stroke="${INK}" stroke-width="2.5"/>`+lamp(166,44,true,8)+at(152,78,.5,basket())+at(92,120,.66,person('sam',{pose:'up',mood:'happy'})),
    'nine-windows':times(9,i=>`<svg x="${76+(i%3)*61}" y="${7+Math.floor(i/3)*40}" width="56" height="36" viewBox="0 0 200 130">${small(windows[i][2])}<rect width="200" height="130" fill="none" stroke="${i===4?BLUE:GREY}" stroke-width="${i===4?16:6}"/></svg>`),
    brainstorming:[rounds[0][3][1],rounds[1][3][1],rounds[2][3][0],rounds[3][3][3]].map(([,b],i)=>`<g transform="translate(${16+i*76} ${[34,18,34,18][i]}) rotate(${[-4,3,-2,4][i]})">${box(0,0,70,70,[SAND,PALE,MINT,SAND][i],INK,1.5,2)}<svg x="4" y="8" width="62" height="54" viewBox="0 0 120 96">${b}</svg></g>`).join(''),
    scamper:[1,2,4].map((n,i)=>`<svg x="${10+i*104}" y="26" width="102" height="78" viewBox="60 10 320 256">${verbs[n][5]}</svg>`).join(''),
    'sorting-ideas':[[SAND,3,0],[PALE,2,0],[MINT,3,2]].map(([f,n,v],g)=>times(n,k=>box(48+g*84,14+k*36,66,28,f,INK,1.5,2)+(k===0?times([3,1,2][g],d=>dot(62+g*84+d*13,28,4.5,RUST)):''))).join(''),
    'thinking-maps':`<svg x="8" y="24" width="150" height="86" viewBox="0 0 660 380">${mapKinds.mind[3]()}</svg><defs><marker id="arrow-loop" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${RUST}"/></marker></defs><svg x="172" y="24" width="150" height="86" viewBox="0 0 660 380">${mapKinds.system[3](false)}</svg>`,
    bodystorming:path('M40 112H290','#4c63d2',7,'none','stroke-dasharray="26 5"')+path('M214 112V24H262','#4c63d2',7,'none','stroke-dasharray="26 5"')+at(130,108,.68,person('sam',{pose:'hold',legs:'walk',mood:'surprised'}))+at(136,38,.6,basket())+text(196,40,'!',{size:28,fill:RUST}),
    'feedback-capture-grid':path('M165 12V118M60 65H270',INK,2.5)+corners.map(([id],i)=>`<svg x="${[92,216][i%2]}" y="${[20,74][Math.floor(i/2)]}" width="34" height="34" viewBox="0 0 24 24">${cornerIcons[id]}</svg>`).join('')
  });
})();
