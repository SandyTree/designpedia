/* Demonstrations for people-content.js. All drawings are original, and all example data is invented unless the text names a source. */
(() => {
  const {demos,sketches,frame,segments,range,bind,preview}=window.DesignpediaPatternDemos;
  const {articles}=window.Designpedia;
  const {bands,problems}=window.DesignpediaPeople;
  const INK='#232638',BLUE='#3438a7',RUST='#b9520b',SAND='#ffd98a',PALE='#dfe3fa',MIST='#c9ccf3',ORANGE='#f3a45c',GREEN='#2f7d5b',GREY='#8b91a7',SKIN=['#f2c4a6','#c98d63','#8a5a3c','#e8b48f','#a86f4a'];
  const reading='<p class="pattern-reading" data-reading aria-live="polite"></p>';
  const say=(root,name,text)=>{root.querySelector('[data-reading]').innerHTML=`<strong>${name}</strong> ${text}`;};
  const svg=(w,h,label,body)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const t=(x,y,text,size=13,fill=INK,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${text}</text>`;
  const mid='text-anchor="middle"',bold='font-weight="650"';
  const box=(x,y,w,h,fill,r=0,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const line=(d,stroke=INK,width=3,extra='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const arrow=(x1,y1,x2,y2,color=INK,width=3)=>{const a=Math.atan2(y2-y1,x2-x1),p=s=>`${(x2-11*Math.cos(a+s)).toFixed(1)} ${(y2-11*Math.sin(a+s)).toFixed(1)}`;return line(`M${x1} ${y1}L${x2} ${y2}M${p(.5)}L${x2} ${y2}L${p(-.5)}`,color,width);};
  const stage=(extra='')=>`<div class="people-stage ${extra}" data-scene></div>`;
  const scene=(root,html)=>{root.querySelector('[data-scene]').innerHTML=html;};
  /* A standing figure. (x, y) is the middle of the feet, h the height. */
  const figure=(x,y,h,color=BLUE,skin=SKIN[0],extra='')=>{const r=h*.11,top=y-h;return `<g ${extra}><circle cx="${x}" cy="${top+r}" r="${r}" fill="${skin}"/><path d="M${x-h*.13} ${y-h*.4}V${top+h*.37}Q${x-h*.13} ${top+h*.25} ${x} ${top+h*.25}T${x+h*.13} ${top+h*.37}V${y-h*.4}L${x+h*.1} ${y}H${x+h*.02}L${x} ${y-h*.34}L${x-h*.02} ${y}H${x-h*.1}Z" fill="${color}"/></g>`;};
  const bubble=(x,y,w,h,tail,fill='#fff')=>`<path d="M${x+14} ${y}H${x+w-14}Q${x+w} ${y} ${x+w} ${y+14}V${y+h-14}Q${x+w} ${y+h} ${x+w-14} ${y+h}H${tail+12}L${tail} ${y+h+16}L${tail-6} ${y+h}H${x+14}Q${x} ${y+h} ${x} ${y+h-14}V${y+14}Q${x} ${y} ${x+14} ${y}Z" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;

  /* Map */
  demos['people-map']=root=>{
    const settings={problem:'all'};
    root.innerHTML=frame({title:'What kind of problem is it?',lead:'Choose what you have noticed. The ideas worth a look stay lit, with a question to ask.',className:'people-map-demo',
      controls:segments('problem','What did you notice?',[['all','Show everything'],...Object.entries(problems).map(([id,[name]])=>[id,name])],'all'),
      body:`<div class="people-map">${bands.map(([name,question,slugs],i)=>`<section class="people-band" data-band="${i}" aria-label="${name}"><header><strong>${name}</strong><span>${question}</span></header><ul>${slugs.map(slug=>{const a=articles.find(item=>item.slug===slug);return `<li data-slug="${slug}"><a href="#/patterns/${slug}">${preview(a)}<b>${a.title}</b><span class="people-why"></span></a></li>`;}).join('')}</ul></section>`).join('')}</div>${reading}`,
      foot:'The bands and the matches are Designpedia’s own selection.'});
    bind(root,settings,()=>{
      const chosen=problems[settings.problem]?.[1];
      root.querySelectorAll('[data-slug]').forEach(item=>{const why=chosen?.[item.dataset.slug];item.classList.toggle('lit',Boolean(why));item.classList.toggle('dim',Boolean(chosen&&!why));item.querySelector('.people-why').textContent=why||'';});
      if(chosen){const count=bands.filter(([,,slugs])=>slugs.some(slug=>chosen[slug])).length;say(root,problems[settings.problem][0]+'.',`${Object.keys(chosen).length} ideas to try, from ${count} of the 4 bands.`);}
      else say(root,'From the body to culture.','Each band is a wider circle around the same person.');
    });
  };

  /* Bodies: illustrative, normally distributed heights. Overhead reach is drawn as 1.24 × height. */
  const MEAN=170,SD=10,Z=[-1.645,-.8,0,.8,1.645];
  const cdf=z=>{const k=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*k*(.3193815+k*(-.3565638+k*(1.781478+k*(-1.821256+k*1.330274))));return z>0?1-p:p;};
  demos['body-percentiles']=root=>{
    const settings={task:'reach',level:205};
    root.innerHTML=frame({title:'Who does this height leave out?',lead:'Set the height for reaching up, then for walking under.',
      controls:segments('task','Task',[['reach','Reach a shelf'],['under','Walk under a beam']],'reach')+range('level','Height',160,230,205,' cm'),
      body:stage()+reading,foot:'Invented population: mean height 170 cm, standard deviation 10 cm. Do not use these numbers in a real design.'});
    bind(root,settings,()=>{
      const reach=settings.task==='reach',level=settings.level,Y=cm=>300-cm*1.12,share=reach?1-cdf((level/1.24-MEAN)/SD):cdf((level-2-MEAN)/SD);
      const people=Z.map((z,i)=>{const h=MEAN+z*SD,ok=reach?h*1.24>=level:h+2<=level,x=130+i*105,color=ok?BLUE:'#c5c9d8';return figure(x,300,h*1.12,color,ok?SKIN[i]:'#dfe2ea')+(reach?line(`M${x+h*.125} ${Y(h*.68)}L${x+h*.17} ${Y(h*1.24)}`,color,8):'')+t(x,322,['5th','25th','50th','75th','95th'][i],12,GREY,mid)+t(x,Y(h*.45),ok?'✓':'✕',18,ok?'#fff':INK,mid+' '+bold);}).join('');
      scene(root,svg(640,335,`${reach?'A shelf':'A beam'} at ${level} centimetres and five people of different heights`,`${box(50,Y(level)-(reach?0:20),560,reach?9:20,reach?RUST:ORANGE,2)}${reach?[80,230,380,520].map((x,i)=>box(x,Y(level)-26,20+i*4,26,[SAND,MIST,ORANGE,PALE][i],3)).join(''):''}${line('M40 300H620',GREY,2)}${people}${t(50,Y(level)+(reach?26:18),level+' cm',13,RUST,bold)}`));
      const pct=Math.max(0,Math.min(100,Math.round(share*100))),near=share>.995?'nearly everyone':share<.005?'almost nobody':pct+'% of this population';
      say(root,reach?'Reach: the smallest people set the limit.':'Clearance: the largest people set the limit.',`At ${level} cm it works for ${near}.`+(Math.abs(share-.5)<.08?' This is the “average” solution, and about half are left out.':''));
    });
  };

  /* Pointing: a real, small timing test. */
  demos['pointing-distance']=root=>{
    const settings={size:'44',gap:'far'};let started=0,times=[];
    root.innerHTML=frame({title:'How fast is your hand?',lead:'Press Start, then the orange target. Repeat with another size or distance.',
      controls:segments('size','Target size',[['16','16 px'],['24','24 px'],['44','44 px'],['80','80 px']],'44')+segments('gap','Distance',[['near','Near'],['far','Far']],'far'),
      body:`<div class="point-stage"><button type="button" class="point-start">Start</button><button type="button" class="point-target" aria-label="Target"></button></div>${reading}<ol class="point-log" aria-label="Your times"></ol>`,
      foot:'Your times stay on this page. With a keyboard you can press both buttons, but the time then says nothing about size.'});
    const start=root.querySelector('.point-start'),target=root.querySelector('.point-target'),log=root.querySelector('.point-log');
    const names=()=>`${settings.size} px, ${settings.gap}`;
    bind(root,settings,()=>{started=0;target.style.setProperty('--size',settings.size+'px');target.dataset.gap=settings.gap;target.classList.remove('ready');
      say(root,names()+'.',{16:'Smaller than the web minimum of 24 px, unless it has space around it.',24:'The minimum size in WCAG 2.2 at level AA.',44:'A comfortable size for a finger.',80:'Hard to miss, and it takes up a lot of room.'}[settings.size]);});
    start.addEventListener('click',()=>{started=performance.now();target.classList.add('ready');say(root,'Go.','Press the orange target.');});
    target.addEventListener('click',()=>{if(!started){say(root,'Press Start first.','The clock begins there.');return;}
      const time=Math.round(performance.now()-started);started=0;target.classList.remove('ready');times=[[names(),time],...times].slice(0,6);const most=Math.max(...times.map(item=>item[1]));
      log.innerHTML=times.map(([name,ms])=>`<li><span>${name}</span><i style="--w:${Math.max(4,ms/most*100).toFixed(0)}%"></i><b>${ms} ms</b></li>`).join('');say(root,time+' ms.','One try is mostly chance. Do each setting a few times, and the pattern appears.');});
  };

  /* Gestalt grouping */
  demos['perceptual-grouping']=root=>{
    const settings={cue:'none',rival:'off'};
    root.innerHTML=frame({title:'How many groups do you see?',lead:'The dots never change in number. Only the cue does.',
      controls:segments('cue','Cue',[['none','None'],['near','Closeness'],['alike','Likeness'],['region','Shared background'],['joined','Connection']],'none')+segments('rival','Add rival colours',[['off','No'],['on','Yes']],'off'),
      body:stage('narrow')+reading,foot:'With rival colours, two cues disagree. Which one wins for you?'});
    bind(root,settings,()=>{
      const X=i=>70+i*68+(settings.cue==='near'?[-26,-46,8,-12,46,26][i]:0),Y=j=>50+j*58;let body='';
      if(settings.cue==='region')body+=[0,1,2].map(g=>box(X(g*2)-29,16,126,242,'#fff',16,`stroke="${GREY}" stroke-width="1.5"`)).join('');
      if(settings.cue==='joined')body+=[0,1,2].map(g=>[0,1,2,3].map(j=>line(`M${X(g*2)} ${Y(j)}H${X(g*2+1)}`,INK,5)).join('')+line(`M${X(g*2)} ${Y(0)}V${Y(3)}`,INK,5)).join('');
      for(let i=0;i<6;i++)for(let j=0;j<4;j++){const alike=settings.cue==='alike',color=settings.rival==='on'?(j%2?RUST:BLUE):alike?[BLUE,ORANGE,GREEN][Math.floor(i/2)]:BLUE;body+=alike&&Math.floor(i/2)===1?box(X(i)-15,Y(j)-15,30,30,color,3):alike&&Math.floor(i/2)===2?`<path d="M${X(i)} ${Y(j)-18}L${X(i)+18} ${Y(j)+14}H${X(i)-18}Z" fill="${color}"/>`:`<circle cx="${X(i)}" cy="${Y(j)}" r="16" fill="${color}"/>`;}
      scene(root,svg(480,274,'Twenty-four marks in six columns and four rows',body));
      const text={none:['One block.','Even spacing gives the eye no reason to divide it.'],near:['Three pairs of columns.','A little space is enough. Nothing else was added.'],alike:['Three kinds.','Shape and colour make families, although the spacing is even.'],region:['Three cards.','The background decides, even where the dots are evenly spaced.'],joined:['Three ladders.','Connected things read as one object.']}[settings.cue];
      say(root,settings.rival==='on'?'Two answers at once.':text[0],settings.rival==='on'?(settings.cue==='none'?'Now you see rows, because the colours run sideways.':'The colours say rows, and the other cue says columns.'):text[1]);
    });
  };

  /* Doors */
  const door=(hardware)=>`${box(60,20,190,290,'#d9dcec',4)}${box(74,34,162,276,'#a9764c',2)}${line('M94 60H216V150H94ZM94 176H216V286H94Z','#8d5f3a',3)}`+({none:'',plate:box(186,138,36,72,'#c9ced9',4,`stroke="${INK}" stroke-width="2"`),handle:line('M206 136H192V208H206','#e9ecf4',10)+line('M206 136H192V208H206',INK,2),sign:line('M206 136H192V208H206','#e9ecf4',10)+line('M206 136H192V208H206',INK,2)+box(104,150,72,30,'#fff',3,`stroke="${INK}" stroke-width="2" transform="rotate(-4 140 165)"`)}[hardware]);
  demos['affordances-and-signifiers']=root=>{
    const settings={hardware:'handle',opens:'push'};
    root.innerHTML=frame({title:'Push or pull?',lead:'Choose the hardware and the way the door really opens.',
      controls:segments('hardware','Hardware',[['none','Nothing'],['plate','Flat plate'],['handle','Handle'],['sign','Handle and a sign']],'handle')+segments('opens','The door opens if you',[['push','Push'],['pull','Pull']],'push'),
      body:stage()+reading,foot:'Original drawing of the well-known “Norman door”.'});
    bind(root,settings,()=>{
      const {hardware,opens}=settings,expect={none:'?',plate:'push',handle:'pull',sign:'pull'}[hardware],ok=expect===opens;
      const hand=(x,y,dir,color)=>dir==='?'?t(x+30,y+14,'?',44,color,mid+' '+bold):dir==='push'?arrow(x+66,y,x,y,color,8):arrow(x,y,x+66,y,color,8);
      scene(root,svg(620,325,`A door with ${({none:'no hardware',plate:'a flat plate',handle:'a handle',sign:'a handle and a sign saying '+opens})[hardware]}`,door(hardware)+(hardware==='sign'?t(140,171,opens.toUpperCase(),17,RUST,mid+' '+bold+' transform="rotate(-4 140 165)"'):'')+line('M40 310H580',GREY,2)+figure(310,310,210,BLUE,SKIN[1])+t(400,92,'The hardware says',14,GREY)+hand(400,124,expect,BLUE)+t(480,130,expect==='?'?'nothing':expect,18,INK,bold)+t(400,190,'The door wants',14,GREY)+hand(400,222,opens,RUST)+t(480,228,opens,18,INK,bold)));
      if(hardware==='none')say(root,'No signifier.','The door can be opened, so the affordance exists. Nothing says how, or on which side.');
      else if(hardware==='plate'&&opens==='pull')say(root,'Impossible.','You can only push a flat plate, and this door has to be pulled. There is nothing to hold.');
      else if(hardware==='sign')say(root,ok?'The sign repeats the handle.':'The sign argues with the handle.',ok?'It does no harm, and it was not needed.':'Hands act before eyes read, so people pull anyway. The sign is evidence of the problem.');
      else say(root,ok?'The object answers.':'The object lies.',ok?`${hardware==='plate'?'A plate invites a push':'A handle invites a pull'}, and that is what works. No label needed.`:'A handle invites a pull. People pull, fail, and blame themselves.');
    });
  };

  /* Stove. Burner order: back left, back right, front left, front right. */
  demos['natural-mapping']=root=>{
    const settings={layout:'row',labels:'off'};const order=[0,2,3,1];let pot=1,lit=null,tries=0,hits=0;const names=['back left','back right','front left','front right'];
    root.innerHTML=frame({title:'Light the burner under the pot.',lead:'Guess from the layout. The pot moves after each success.',
      controls:segments('layout','Knobs',[['row','In a row'],['square','Like the burners']],'row')+segments('labels','Labels',[['off','Off'],['on','On']],'off'),
      body:`<div class="stove"><div class="burners" aria-hidden="true">${[0,1,2,3].map(i=>`<span data-burner="${i}"></span>`).join('')}</div><div class="knobs"></div></div>${reading}`,foot:'The row follows one of several orders in use on real stoves.'});
    const draw=()=>root.querySelectorAll('[data-burner]').forEach(el=>{const i=Number(el.dataset.burner);el.classList.toggle('lit',lit===i);el.innerHTML=svg(100,100,'',`<circle cx="50" cy="50" r="40" fill="${lit===i?'#f38b31':'#3b4060'}"/><circle cx="50" cy="50" r="27" fill="none" stroke="${lit===i?SAND:'#6a7093'}" stroke-width="5"/>${pot===i?`<circle cx="50" cy="50" r="29" fill="#d5d9e6" stroke="#fff" stroke-width="3"/><circle cx="50" cy="50" r="19" fill="#c8553d"/><path d="M78 50H98" stroke="#d5d9e6" stroke-width="9" stroke-linecap="round"/>`:''}`);});
    bind(root,settings,()=>{lit=null;tries=0;hits=0;
      const knobs=root.querySelector('.knobs');knobs.dataset.layout=settings.layout;knobs.innerHTML=(settings.layout==='row'?order:[0,1,2,3]).map((burner,i)=>`<button type="button" data-knob="${burner}" aria-label="${settings.labels==='on'?'Knob for the '+names[burner]+' burner':'Knob '+(i+1)}"><i></i>${settings.labels==='on'?`<span>${names[burner]}</span>`:''}</button>`).join('');
      knobs.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{lit=Number(button.dataset.knob);tries++;const hit=lit===pot;if(hit){hits++;pot=[2,3,1,0][pot];}draw();
        say(root,hit?'Lit.':'Wrong burner.',`${hit?`Now the pot is on the ${names[pot]} burner. `:`That was the ${names[lit]} one. `}${hits} right out of ${tries} ${tries===1?'try':'tries'}.`);}));draw();
      say(root,`The pot is on the ${names[pot]} burner.`,settings.layout==='row'?'Four knobs in a line, four burners in a square. Nothing connects them.':'Each knob sits where its burner sits.');});
  };

  /* Thermostat */
  demos['mental-models']=root=>{
    const settings={dial:'30',view:'both'};
    root.innerHTML=frame({title:'The room is 15° and you want 21°.',lead:'How far do you turn the dial? Compare what people often imagine with what an on–off heater does.',
      controls:segments('dial','Set the thermostat to',[['21','21°'],['25','25°'],['30','30°']],'30')+segments('view','Show',[['imagined','What we imagine'],['real','What happens'],['both','Both']],'both'),
      body:stage()+reading,foot:'Simplified: a heater at constant power, in a room without heat loss.'});
    bind(root,settings,()=>{
      const dial=Number(settings.dial),X=m=>190+m*3.9,Y=c=>270-(c-13)*13,rate=.2,curve=r=>{const end=(dial-15)/r;return `M${X(0)} ${Y(15)}L${X(Math.min(end,100))} ${Y(Math.min(dial,15+r*100))}`+(end<100?`H${X(100)}`:'');},imagined=.2*(dial-15)/6,a=(-130+(dial-15)*17)*Math.PI/180;
      const at21=Math.round(6/rate),guess=Math.round(6/imagined);
      scene(root,svg(620,310,'A thermostat dial beside a graph of room temperature over one hundred minutes',
        `<circle cx="85" cy="130" r="58" fill="#fff" stroke="${INK}" stroke-width="3"/>${line(`M85 130L${(85+42*Math.cos(a)).toFixed(1)} ${(130+42*Math.sin(a)).toFixed(1)}`,RUST,6)}${t(85,222,dial+'°',26,INK,mid+' '+bold)}
        ${line(`M${X(0)} 20V270H590`,GREY,2)}${[15,21,25,30].map(c=>t(X(0)-34,Y(c)+4,c+'°',12,GREY)+line(`M${X(0)} ${Y(c)}H590`,c===21?GREEN:'#dde0ea',c===21?2:1,c===21?'stroke-dasharray="6 6"':'')).join('')}${t(X(100),292,'100 minutes',12,GREY,'text-anchor="end"')}${t(X(100),Y(21)+17,'comfortable',12,GREEN,'text-anchor="end"')}
        ${settings.view!=='real'?line(curve(imagined),ORANGE,4,'stroke-dasharray="3 9"'):''}${settings.view!=='imagined'?line(curve(rate),BLUE,5):''}`));
      if(settings.view==='imagined')say(root,'The tap model.',dial===21?'Low setting, slow heat. That is why we feel tempted to turn it up.':`More dial, more heat: we expect 21° after about ${guess} minutes.`);
      else say(root,'The switch model.',`The heater is on or off, so 21° arrives after ${at21} minutes at every setting.`+(dial===21?' Then it stops.':` At ${dial}° it keeps going, and the room gets too hot.`));
    });
  };

  /* Seven stages */
  const stages=[['Goal','I want to read in bed.','What do I want?','Nothing to press yet. The wish comes from the room being dark.'],['Plan','I will turn on the lamp.','What are my options?','Is there a lamp by the bed, or only a panel by the door?'],['Specify','There should be a switch on the cord.','What can I do here?','A signifier helps: a visible switch, where hands expect one.'],['Perform','Press.','How do I do it?','Is it a press, a turn, or a touch on the base?'],['Perceive','The room is brighter.','What happened?','Light is instant feedback. A lamp that takes two seconds gets pressed twice.'],['Interpret','The lamp is on. Did the ceiling light change as well?','What does it mean?','If one press changes three lights, the result is hard to explain.'],['Compare','I can read. Good.','Is this what I wanted?','Too bright? Then a new loop begins, with a new goal.']];
  demos['action-cycle']=root=>{
    const settings={step:'0'};
    root.innerHTML=frame({title:'A lamp in a hotel room',lead:'Go round the loop. Each stage asks the design a question.',
      controls:segments('step','Stage',stages.map(([name],i)=>[i,(i+1)+'. '+name]),0),body:stage()+reading,foot:'The questions are paraphrased from Norman’s seven stages.'});
    bind(root,settings,()=>{
      const s=Number(settings.step),P=[[200,48],[92,100],[92,170],[92,240],[308,240],[308,170],[308,100]],on=s>=4,tint=i=>i===0?SAND:i<4?MIST:'#ffd9b8';
      scene(root,svg(680,320,`Seven stages in a loop. Stage ${s+1}, ${stages[s][0]}, is highlighted. The lamp is ${on?'on':'off'}.`,
        `${line('M150 62L118 78M92 124V146M92 194V216M150 268Q200 292 250 268M308 216V194M308 146V124M282 78L250 62',GREY,3)}${t(12,172,'do',14,GREY,'transform="rotate(-90 20 172)"')}${t(388,170,'check',14,GREY,'transform="rotate(90 388 160)"')}${t(200,300,'the world',13,GREY,mid)}
        ${P.map(([x,y],i)=>box(x-54,y-22,108,44,i===s?BLUE:tint(i),22)+t(x,y+5,stages[i][0],14,i===s?'#fff':INK,mid+' '+bold)).join('')}
        ${box(430,20,230,280,on?'#fff4d6':'#2b3052',10)}${on?`<path d="M560 120L470 270H650Z" fill="#ffe39a" opacity=".8"/>`:''}${line('M560 120V228M540 230H580',on?INK:'#7f86ad',6)}<path d="M532 122L546 84H574L588 122Z" fill="${on?ORANGE:'#565d92'}"/>${box(446,232,198,54,on?'#c98d63':'#474d78',5)}${line(`M574 230Q606 238 602 200`,on?INK:'#7f86ad',3)}<circle cx="602" cy="196" r="${s===2||s===3?10:6}" fill="${s===2||s===3?SAND:'#aab0d0'}"/>${figure(490,232,84,on?BLUE:'#6a70a8',on?SKIN[3]:'#8c7f92')}`));
      say(root,stages[s][2],`<em>${stages[s][1]}</em> ${stages[s][3]}`);
    });
  };

  /* Constraints */
  const limitsShown={
    physical:['Physical','Shape decides. The plug goes in one way.','Make the shape easy to see, or people will turn it three times.',`${box(330,60,170,170,'#fff',14,`stroke="${INK}" stroke-width="3"`)}<path d="M380 110H436L456 145L436 180H380Z" fill="${INK}"/>${box(70,95,120,100,'#aeb4cc',14)}<path d="M190 118H226L246 145L226 172H190Z" fill="${BLUE}"/>${line('M70 145Q30 145 20 220',INK,8)}${arrow(262,145,314,145,RUST,5)}`],
    cultural:['Cultural','Convention decides. Red says stop.','It works only for people who learned the same convention.',`${box(200,30,120,236,'#2b3052',18)}<circle cx="260" cy="78" r="30" fill="#e0483e"/><circle cx="260" cy="148" r="30" fill="#5c5a4e"/><circle cx="260" cy="218" r="30" fill="#3f5b52"/>${figure(430,266,130,BLUE,SKIN[2])}${line('M360 268H520',GREY,3)}`],
    semantic:['Semantic','Meaning decides. A rain jacket goes on last.','The hint comes from knowing what the thing is for.',`${figure(110,262,190,ORANGE,SKIN[0])}${arrow(170,150,216,150,GREY,4)}${figure(280,262,190,ORANGE,SKIN[0])}<path d="M246 250V130Q246 104 280 100T314 130V250Z" fill="${BLUE}" opacity=".9"/>${line('M280 104V250','#fff',3)}${[[380,70],[430,110],[480,60],[400,160],[460,180],[505,140]].map(([x,y])=>line(`M${x} ${y}L${x-8} ${y+22}`,'#7aa7d9',5)).join('')}`],
    logical:['Logical','What is left decides. One piece, one gap.','No knowledge needed, but only the last step is this easy.',`${[0,1,2].flatMap(i=>[0,1,2].map(j=>i===1&&j===1?box(170+i*62,60+j*62,60,60,'#fff',4,`stroke="${GREY}" stroke-width="2" stroke-dasharray="6 5"`):box(170+i*62,60+j*62,60,60,[MIST,SAND,ORANGE,PALE][(i+j*2)%4],4))).join('')}${box(420,122,60,60,BLUE,4,'transform="rotate(12 450 152)"')}${arrow(410,152,302,152,RUST,5)}`],
    interlock:['Interlock','The order is enforced. Open the door, and the oven stops.','Good for danger that depends on sequence.',`${box(90,70,340,180,'#fff',12,`stroke="${INK}" stroke-width="3"`)}${box(112,92,210,136,'#3b4060',6)}<path d="M112 92L60 62V260L112 228Z" fill="#aeb4cc" stroke="${INK}" stroke-width="3"/>${box(342,96,68,30,'#e5e8ee',4)}${t(376,117,'0:42',15,RUST,mid+' '+bold)}<circle cx="376" cy="170" r="16" fill="#e0483e"/>${t(376,212,'off',14,INK,mid)}`],
    lockin:['Lock-in','You are kept until it is finished. “Save before closing?”','Offer the wanted action in the message itself.',`${box(80,40,360,220,'#fff',10,`stroke="${INK}" stroke-width="3"`)}${box(80,40,360,34,MIST,10)}${box(110,96,200,10,'#d3d8e6',4)}${box(110,116,260,10,'#d3d8e6',4)}${box(140,140,240,96,'#fff',10,`stroke="${BLUE}" stroke-width="3"`)}${t(260,172,'Save your changes?',16,INK,mid+' '+bold)}${box(160,190,90,30,'#eef0f7',6)}${t(205,210,'Discard',13,INK,mid)}${box(268,190,90,30,BLUE,6)}${t(313,210,'Save',13,'#fff',mid)}`],
    lockout:['Lockout','You are kept away. A gate stops people from running past the exit into the cellar.','It should be a pause, not a wall, or someone will prop it open.',`${line('M40 60H120V100H180V140H240V180H330',INK,5)}${line('M330 180H380V214H430V250H500',GREY,5)}${line('M344 180V116M344 130H398V180',RUST,7)}${box(250,84,64,30,GREEN,4)}${t(282,105,'EXIT',15,'#fff',mid+' '+bold)}${arrow(258,132,316,132,GREEN,5)}${figure(212,178,88,BLUE,SKIN[4])}${t(440,204,'cellar',14,GREY)}`]
  };
  demos.constraints=root=>{
    const settings={limit:'physical'};
    root.innerHTML=frame({title:'What stops you from getting it wrong?',lead:'Four kinds of limit, and three ways to insist.',
      controls:segments('limit','Limits and forcing functions',Object.entries(limitsShown).map(([id,[name]])=>[id,name]),'physical'),body:stage()+reading,foot:'The first four are kinds of constraint. Interlock, lock-in, and lockout are forcing functions.'});
    bind(root,settings,()=>{const [name,text,tip,art]=limitsShown[settings.limit];scene(root,svg(540,290,name+' example',art));say(root,text,tip);});
  };

  /* Errors: [button, meant, did, slip?, stage index, kind, repair] */
  const errors={
    milk:['Milk in the cupboard','Put the milk in the fridge','Put it in the cupboard',true,2,'the right action, on a similar object','Make things that sit side by side look and feel different.'],
    road:['The old way home','Drive to the shop after work','Drove home as usual',true,2,'a habit captured the action','Let two sequences differ from the first step, not only the last.'],
    caps:['CAPS LOCK','Type a password','tYPED IT iN tHE wRONG cASE',true,2,'the same keys, in another mode','Show the mode where people are looking, or remove it.'],
    card:['The card in the machine','Take the card and the cash','Took the cash and left',true,3,'the last step was forgotten','Return the card first. Nobody forgets the cash.'],
    rule:['The wrong rule','Put out a burning pan of oil','Poured water on it',false,1,'a good rule, used in the wrong situation','Put the right action next to the danger: a lid, or a fire blanket.'],
    fuel:['The wrong unit','Order enough fuel','Counted pounds as kilograms',false,1,'the picture of the situation was wrong','Show the unit beside the number, and question unlikely amounts.']
  };
  demos['slips-and-mistakes']=root=>{
    const settings={error:'milk'};
    root.innerHTML=frame({title:'Where did it go wrong?',lead:'Six errors. The plan was right in four of them.',
      controls:segments('error','What happened',Object.entries(errors).map(([id,[name]])=>[id,name]),'milk'),body:stage()+reading,foot:'Everyday examples. The fuel error is one that Norman describes from an aircraft that had to glide to a landing.'});
    bind(root,settings,()=>{
      const [name,meant,did,slip,at,kind,fix]=errors[settings.error],steps=['Goal','Plan','Action','Finish'];
      scene(root,svg(680,250,`${name}: a ${slip?'slip':'mistake'}, which broke at the ${steps[at].toLowerCase()}`,
        `${t(20,34,'Meant',13,GREY)}${t(90,34,meant,18,INK,bold)}${steps.map((step,i)=>{const x=20+i*165,bad=i===at,after=i>at;return (i?arrow(x-34,122,x-6,122,after||bad?RUST:GREEN,4):'')+box(x,84,126,76,bad?RUST:after?'#fbe3d2':'#dcefe6',12)+t(x+63,118,step,16,bad?'#fff':INK,mid+' '+bold)+t(x+63,142,bad?'broke here':after?'carried on':'fine',13,bad?'#fff':after?RUST:GREEN,mid);}).join('')}${t(20,216,'Did',13,GREY)}${t(90,216,did,18,RUST,bold)}`));
      say(root,(slip?'A slip: ':'A mistake: ')+kind+'.',fix);
    });
  };

  /* Memory test */
  demos['memory-in-the-world']=root=>{
    const codes={4:['7392','73 92'],8:['58140736','58 14 07 36'],12:['259174806313','259 174 806 313']},settings={length:'8',shape:'plain',place:'head'};let hidden=false;
    root.innerHTML=frame({title:'Can you carry this code?',lead:'Read it, hide it, and type it. Then let the page carry it for you.',
      controls:segments('length','Length',[['4','4 digits'],['8','8 digits'],['12','12 digits']],'8')+segments('shape','Written',[['plain','In one string'],['groups','In groups']],'plain')+segments('place','While you type',[['head','Hide the code'],['world','Keep it visible']],'head'),
      body:`<div class="memory-stage"><p class="memory-code" data-code></p><div class="memory-row"><button type="button" class="demo-action primary" data-ready></button><label>Type the code<input type="text" inputmode="numeric" autocomplete="off" data-answer></label><button type="button" class="demo-action" data-check>Check</button></div></div>${reading}`,foot:'Try counting backwards from 30 before you type. That shows how fragile the memory is.'});
    const code=root.querySelector('[data-code]'),ready=root.querySelector('[data-ready]'),answer=root.querySelector('[data-answer]');
    const show=()=>{const text=codes[settings.length][settings.shape==='groups'?1:0];code.textContent=hidden?text.replace(/\d/g,'•'):text;ready.textContent=hidden?'Show it again':settings.place==='head'?'Hide and type':'Start typing';};
    bind(root,settings,()=>{hidden=false;answer.value='';show();say(root,settings.place==='head'?'In the head.':'In the world.',settings.place==='head'?'Read the code once, then hide it.':'Nothing to remember. The work is now to look back and forth.');});
    ready.addEventListener('click',()=>{hidden=!hidden&&settings.place==='head';show();answer.focus();});
    const check=()=>{const given=answer.value.replace(/\D/g,''),right=codes[settings.length][0];if(!given){say(root,'Nothing typed yet.','Enter as many digits as you can.');return;}
      const same=[...right].filter((d,i)=>given[i]===d).length;say(root,given===right?'All '+right.length+' correct.':`${same} of ${right.length} in the right place.`,settings.place==='world'?'The page did the remembering.':hidden?(given===right?'Now try a longer one, or let someone talk to you meanwhile.':'That is ordinary. Try it in groups.'):'The code was still visible, so this one does not count as memory.');};
    root.querySelector('[data-check]').addEventListener('click',check);answer.addEventListener('keydown',event=>{if(event.key==='Enter')check();});
  };

  /* Teapot */
  const teapot=(x,y,s,fill,extra='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g ${extra}><path d="M60 -20Q104 -44 96 0T54 34" fill="none" stroke="${fill}" stroke-width="12"/><path d="M-52 6Q-80 -4 -92 -44L-78 -48Q-66 -22 -46 -20Z" fill="${fill}"/><path d="M-60 0Q-60 -52 0 -52T60 0Q60 52 0 52T-60 0Z" fill="${fill}"/><path d="M-30 -48Q0 -66 30 -48Z" fill="${INK}"/><circle cy="-64" r="8" fill="${INK}"/><path d="M-40 -4Q0 18 40 -4" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/></g></g>`;
  demos['levels-of-processing']=root=>{
    const settings={level:'visceral',pot:'pretty'};
    root.innerHTML=frame({title:'What do you feel about this teapot?',lead:'Look, use, remember. Then compare it with a plain one.',
      controls:segments('level','Level',[['visceral','At first sight'],['behavioural','In use'],['reflective','Ten years later']],'visceral')+segments('pot','Teapot',[['pretty','The beauty that drips'],['plain','The plain one that pours']],'pretty'),body:stage()+reading,foot:'Invented teapots, after Norman’s three levels.'});
    bind(root,settings,()=>{
      const pretty=settings.pot==='pretty',fill=pretty?'#c8553d':'#8f97ab',level=settings.level,tilt=level==='behavioural'?'transform="rotate(-24)"':'';let extra='';
      if(level==='visceral')extra=pretty?[-120,-90,-60].map(deg=>{const a=deg*Math.PI/180;return line(`M${(270+118*Math.cos(a)).toFixed(0)} ${(192+122*Math.sin(a)).toFixed(0)}L${(270+138*Math.cos(a)).toFixed(0)} ${(192+144*Math.sin(a)).toFixed(0)}`,ORANGE,5);}).join(''):'';
      if(level==='behavioural')extra=`<path d="M108 206H178L168 256H118Z" fill="#fff" stroke="${INK}" stroke-width="3"/>`+line('M157 134Q142 160 143 210','#b77b38',pretty?4:9)+(pretty?[[176,166],[190,196],[202,232],[184,250]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="8" fill="#b77b38"/>`).join('')+'<ellipse cx="214" cy="268" rx="42" ry="7" fill="#d9a35f"/>':'');
      if(level==='reflective')extra=pretty?box(396,50,110,132,'#fff',3,`stroke="${INK}" stroke-width="3"`)+figure(438,172,96,GREEN,SKIN[3])+figure(470,172,66,ORANGE,SKIN[3])+t(451,212,'Grandmother and me',13,GREY,mid):t(452,130,'…',44,GREY,mid);
      scene(root,svg(540,290,(pretty?'A round red teapot':'A plain grey teapot')+({visceral:'',behavioural:pretty?' dripping while it pours':' pouring cleanly',reflective:pretty?' beside a family photograph':''})[level],`${line('M40 276H500',GREY,2)}${teapot(level==='reflective'?200:270,level==='behavioural'?130:200,level==='behavioural'?1.15:1.45,fill,tilt)}${extra}`));
      const text={visceral:[['I want it.','Immediate, and it says nothing about how the pot works.'],['Hm.','No reaction is also a reaction. It may never leave the shelf.']],behavioural:[['Not again.','You expected tea in the cup. The expectation failed, and that is what irritates.'],['It just works.','Control feels good, and soon you stop noticing it.']],reflective:[['It was hers.','The drip has become part of the story. Meaning can outlast poor use.'],['Which teapot?','Years of good service, and nothing to tell.']]}[level][pretty?0:1];say(root,text[0],text[1]);
    });
  };

  /* Three needs */
  demos['three-needs']=root=>{
    const settings={autonomy:'low',competence:'high',relatedness:'low'};
    root.innerHTML=frame({title:'A language app, built from three choices',lead:'Change what the app offers, and see which needs are fed.',
      controls:segments('autonomy','Lessons',[['low','Fixed daily plan'],['high','Choose topic and pace']],'low')+segments('competence','After an exercise',[['low','“Wrong”'],['high','Shows what you can say now']],'high')+segments('relatedness','Practice',[['low','Alone'],['high','With a partner']],'low'),
      body:stage('narrow')+reading,foot:'An illustration of the theory. It does not measure motivation.'});
    bind(root,settings,()=>{
      const C=[['autonomy','Autonomy','I choose',180,112,BLUE],['competence','Competence','I can',300,112,RUST],['relatedness','Relatedness','We belong',240,212,GREEN]];
      scene(root,svg(480,320,C.map(([k,name])=>`${name}: ${settings[k]==='high'?'supported':'not supported'}`).join('. '),C.map(([k,,,x,y,color])=>`<circle cx="${x}" cy="${y}" r="92" fill="${settings[k]==='high'?color:'#fff'}" fill-opacity="${settings[k]==='high'?.24:.5}" stroke="${color}" stroke-width="3" ${settings[k]==='high'?'':'stroke-dasharray="6 7"'}/>`).join('')+[[147,96],[333,96],[240,264]].map(([x,y],i)=>t(x,y,C[i][1],15,INK,mid+' '+bold)+t(x,y+20,C[i][2],13,settings[C[i][0]]==='high'?C[i][5]:GREY,mid)).join('')));
      const fed=C.filter(([k])=>settings[k]==='high'),missing=C.filter(([k])=>settings[k]!=='high').map(([,name])=>name.toLowerCase());
      say(root,fed.length+' of 3 needs supported.',fed.length===3?'You choose, you improve, and someone notices.':fed.length===0?'A streak counter would now have to do all the work.':`Missing: ${missing.join(' and ')}. ${settings.autonomy==='low'?'“It feels like homework.”':settings.competence==='low'?'“I am just bad at this.”':'“Nobody would notice if I stopped.”'}`);
    });
  };

  /* Goffman */
  demos['front-and-back-stage']=root=>{
    const settings={place:'restaurant',view:'front'};
    root.innerHTML=frame({title:'Lift the curtain',lead:'See what the audience sees, then what it costs to show it.',
      controls:segments('place','Place',[['restaurant','Restaurant'],['call','Video call']],'restaurant')+segments('view','View',[['front','Front stage'],['back','Back stage'],['both','No curtain']],'front'),body:stage()+reading,foot:'Original scenes. The restaurant is a common example of Goffman’s idea.'});
    bind(root,settings,()=>{
      const {place,view}=settings,calm=(x)=>figure(x,270,150,INK,SKIN[1])+box(x-14,184,28,34,'#fff',4);
      const front=place==='restaurant'?`${box(0,0,320,300,'#fff1d9')}${box(0,270,320,30,'#d9a36c')}<ellipse cx="100" cy="214" rx="66" ry="12" fill="#fff" stroke="${INK}" stroke-width="2"/>${line('M100 226V270',INK,5)}${line('M100 202V176',RUST,5)}<circle cx="100" cy="170" r="7" fill="${ORANGE}"/>${figure(34,270,112,GREEN,SKIN[3])}${figure(168,270,112,BLUE,SKIN[4])}${calm(256)}${line('M256 190L222 176',INK,8)}<ellipse cx="212" cy="172" rx="24" ry="5" fill="#fff" stroke="${INK}" stroke-width="2"/>`
        :`${box(0,0,320,300,'#e8ecf7')}${box(40,40,240,170,'#cdd9ea',8,`stroke="${INK}" stroke-width="5"`)}${box(196,60,60,90,'#fff',2)}${[0,1,2,3].map(i=>box(202+i*13,70,9,70,[BLUE,RUST,GREEN,ORANGE][i],1)).join('')}<circle cx="142" cy="112" r="28" fill="${SKIN[1]}"/><path d="M92 206Q92 148 142 148T192 206Z" fill="${INK}"/><path d="M132 150L142 168L152 150Z" fill="#fff"/>${box(130,212,60,34,GREY,2)}${box(90,246,140,12,GREY,4)}`;
      const back=place==='restaurant'?`${box(320,0,320,300,'#dfe3ea')}${box(320,270,320,30,'#a7adbd')}${box(520,170,110,100,'#8f97ab',4)}${box(534,146,50,24,INK,4)}${[0,1,2].map(i=>line(`M${545+i*14} 136Q${538+i*14} 122 ${547+i*14} 108`,'#fff',4)).join('')}${figure(480,270,140,'#fff',SKIN[2])}${box(338,216,66,54,'#c9ced9',3)}${[0,1,2,3,4].map(i=>`<ellipse cx="371" cy="${212-i*7}" rx="25" ry="5" fill="#fff" stroke="${GREY}" stroke-width="1.5"/>`).join('')}<g transform="rotate(12 424 270)">${figure(424,268,128,INK,SKIN[1])}</g>${t(436,118,'pff…',19,RUST,bold)}`
        :`${box(320,0,320,300,'#f3e4d3')}${box(320,270,320,30,'#caa27c')}${box(350,190,120,10,'#8a5a3c',2)}${line('M360 200V270M460 200V270','#8a5a3c',6)}${box(366,152,60,38,GREY,3)}${figure(496,270,146,INK,SKIN[1])}${box(476,212,40,30,'#8fb2dc',3)}${box(476,240,18,30,SKIN[1],3)}${box(498,240,18,30,SKIN[1],3)}${line('M560 266Q575 236 596 252T630 246',ORANGE,14)}${line('M556 226H626V268',GREEN,7)}${figure(596,270,64,ORANGE,SKIN[3])}${t(520,112,'laundry, child, pyjamas',13,INK,mid)}`;
      const curtain=x=>`<g>${[0,1,2,3,4,5,6,7].map(i=>box(x+i*40,0,40,300,i%2?'#8f2f36':'#a83c43')).join('')}${box(x,0,320,20,'#74252b')}</g>`;
      scene(root,svg(640,300,`${place==='restaurant'?'A restaurant and its kitchen':'A video call and the room behind it'}, showing ${view==='both'?'both sides':'the '+view+' stage'}`,front+back+(view==='front'?curtain(320):view==='back'?curtain(0):line('M320 0V300',INK,4,'stroke-dasharray="8 10"'))));
      const text={restaurant:{front:['Calm, quick, and smiling.','The role is part of the meal, and guests notice only when it slips.'],back:['Shoulders down.','The dishes pile up, somebody sighs, and that is how the next smile becomes possible.'],both:['An open kitchen.','The cooks are now on stage all evening. Where do they rest?']},call:{front:['A jacket and a tidy shelf.','The frame decides which part of the room exists.'],back:['The rest of the room.','The back stage begins a few centimetres outside the picture.'],both:['Both at once.','Home and work share one room. A preview and a blurred background are small curtains.']}}[place][view];say(root,text[0],text[1]);
    });
  };

  /* Social norms */
  demos['social-norms']=root=>{
    const settings={home:'low',message:'average'};
    root.innerHTML=frame({title:'What will this household do next month?',lead:'Choose a household and the message on its bill.',
      controls:segments('home','Your household uses',[['low','Less than others'],['high','More than others']],'low')+segments('message','The bill says',[['none','Nothing'],['average','What neighbours use'],['approval','That, and approval']],'average'),body:stage()+reading,foot:'Bars are illustrative. The directions follow the 2007 experiment, and the sizes do not.'});
    bind(root,settings,()=>{
      const low=settings.home==='low',use=low?92:196,shift=settings.message==='none'?0:low?(settings.message==='average'?30:0):-34,next=use+shift,Y=h=>250-h,houses=[120,158,134,150,138];
      const house=(x,h,color,label,w=58)=>`${box(x,Y(h),w,h,color,3)}<path d="M${x-6} ${Y(h)}L${x+w/2} ${Y(h)-24}L${x+w+6} ${Y(h)}Z" fill="${color}"/>${label?t(x+w/2,270,label,13,INK,mid):''}`;
      scene(root,svg(660,285,`Energy use of five neighbours and your household, now and next month`,`${houses.map((h,i)=>house(24+i*70,h,'#c9ccdb',i===2?'neighbours':'',48)).join('')}${settings.message!=='none'?line(`M14 ${Y(140)}H640`,BLUE,2,'stroke-dasharray="7 7"')+t(640,Y(140)-8,'average',12,BLUE,'text-anchor="end"'):''}${house(410,use,ORANGE,'you, now')}${house(530,next,shift>0?RUST:shift<0?GREEN:ORANGE,'next month')}${shift?arrow(503,Y(use),503,Y(next),shift>0?RUST:GREEN,5):''}${settings.message==='approval'?`<g transform="translate(618 40)"><circle r="22" fill="${low?SAND:'#fff'}" stroke="${INK}" stroke-width="2.5"/><circle cx="-8" cy="-5" r="2.6"/><circle cx="8" cy="-5" r="2.6"/>${line(low?'M-10 6Q0 16 10 6':'M-10 12Q0 3 10 12',INK,2.5)}</g>`:''}`));
      say(root,settings.message==='none'?'No comparison.':shift>0?'It backfires.':shift<0?'Use goes down.':'Use stays low.',settings.message==='none'?'Nothing on the bill tells them what is normal.':shift>0?'“We use less than average, so we can relax.” The average pulls from below as well.':shift<0?(settings.message==='average'?'The household learns that it stands out.':'The frown adds that others mind, too.'):'The smile says: what you do is good, keep going.');
    });
  };

  /* Rites of passage */
  const rites={graduation:['Graduation',['Last lectures, last exam. You hand in your key card.','The ceremony. Everyone in the same gown, nobody quite a student.','Your name is read aloud, and people use the new title.'],'Often well designed, down to the gown.'],job:['A new job',['A farewell lunch, and an empty desk.','The first weeks: you have a laptop, but no idea who decides.','Someone asks you for help. Now you belong.'],'Many companies design the first day and forget the other two parts.'],abroad:['Moving abroad',['Boxes, sold furniture, and goodbyes that nobody planned.','Paperwork, waiting, and a language in which you are less funny.','A neighbour greets you by name.'],'There is seldom a ceremony, so the losses can stay unnamed.']};
  demos['rites-of-passage']=root=>{
    const settings={rite:'graduation',phase:'1'};
    root.innerHTML=frame({title:'Leave, cross, arrive',lead:'Follow one person through the three phases.',
      controls:segments('rite','Change',Object.entries(rites).map(([id,[name]])=>[id,name]),'graduation')+segments('phase','Phase',[['0','1. Separation'],['1','2. Transition'],['2','3. Incorporation']],'1'),body:stage()+reading,foot:'Phases after Arnold van Gennep. Examples invented.'});
    bind(root,settings,()=>{
      const p=Number(settings.phase),X=[110,320,530],colors=[ORANGE,'#fff',BLUE];
      scene(root,svg(640,290,`Three rooms. The person is in room ${p+1}.`,`${box(0,0,214,290,p===0?'#ffe7cf':'#f0ebe6')}${box(214,0,212,290,p===1?'#5b618f':'#c4c8da')}${box(426,0,214,290,p===2?'#dfe3fa':'#eceef6')}${[214,426].map(x=>box(x-9,0,18,290,INK)+box(x-9,90,18,170,p===1?'#5b618f':'#c4c8da')).join('')}${line('M0 260H640',INK,3)}${[40,72,164].map((x,i)=>figure(x,260,[104,96,100][i],ORANGE,SKIN[i],p===0?'':'opacity=".35"')).join('')}${[470,570,604].map((x,i)=>figure(x,260,[100,106,94][i],BLUE,SKIN[i+1],p===2?'':'opacity=".35"')).join('')}${p===1?figure(272,260,110,'#e3e5f0',SKIN[2],'opacity=".8"')+figure(370,260,106,'#e3e5f0',SKIN[4],'opacity=".8"'):''}${figure(X[p],260,136,colors[p],SKIN[0])}${['before','in between','after'].map((label,i)=>t(X[i],34,label,15,i===1&&p===1?'#fff':INK,mid+' '+bold)).join('')}`));
      const [name,texts,remark]=rites[settings.rite];say(root,name+'.',texts[p]+(p===1?' '+remark:''));
    });
  };

  /* Personal space */
  demos['personal-space']=root=>{
    const settings={cm:100};
    root.innerHTML=frame({title:'Step closer',lead:'Move the orange person. When does it start to feel wrong?',controls:range('cm','Distance',20,400,100,' cm'),body:stage()+reading,foot:'Zones as Hall described them for Americans, rounded from feet. Survey figures: Sorokowska and colleagues, 2017.'});
    bind(root,settings,()=>{
      const cm=settings.cm,scale=1.2,x=80,other=x+cm*scale,zones=[[400,'#eef0f8','public'],[305,PALE,'social'],[122,MIST,'personal'],[46,'#a9adea','intimate']],zone=cm<46?0:cm<122?1:cm<305?2:3;
      const top=(cx,color,skin)=>`<ellipse cx="${cx}" cy="150" rx="15" ry="29" fill="${color}"/><circle cx="${cx}" cy="150" r="14" fill="${skin}"/>`;
      scene(root,svg(640,300,`Two people seen from above, ${cm} centimetres apart`,`<defs><clipPath id="space-clip">${box(0,0,640,250,'#fff')}</clipPath></defs><g clip-path="url(#space-clip)">${zones.map(([r,fill])=>`<circle cx="${x}" cy="150" r="${r*scale+(r===400?60:0)}" fill="${fill}"/>`).join('')}</g>${[[24,'intimate'],[84,'personal'],[213,'social'],[366,'public']].map(([c,name])=>t(x+c*scale,28,name,13,INK,mid+' '+bold)).join('')}${line(`M${x} 214H${other}`,INK,2)}${t(x+cm*scale/2,cm<70?234:206,cm+' cm',14,INK,mid+' '+bold)}${top(x,BLUE,SKIN[4])}${top(other,ORANGE,SKIN[0])}${t(20,284,'To a stranger, on average:',12,GREY)}${[[80,'Argentina'],[100,'England'],[140,'Romania']].map(([c,name],i)=>line(`M${x+c*scale} 250V262`,RUST,3)+t(200+i*125,284,`${name} ${c} cm`,12,RUST)).join('')}`));
      const text=[['Intimate.','A whisper or a hug. With a stranger in a lift, we look at the floor.'],['Personal.','Friends talking. '+(cm<80?'For a stranger, this is closer than the average preference in all three countries below.':'For a stranger, this is close to the average preference in Argentina, and too close in Romania.')],['Social.','A counter, a colleague, a meeting.'],['Public.','A lecture. You raise your voice, and faces lose their detail.']][zone];say(root,text[0],text[1]);
    });
  };

  /* Thick description */
  demos['thick-description']=root=>{
    const settings={layer:'thin'};
    const layers={thin:['A right eyelid closes.','Correct, complete, and almost useless.'],twitch:['A twitch.','He is tired. It means nothing, and he hopes that nobody noticed.'],wink:['A wink.','A message to one friend, in a code they share: play along.'],parody:['A parody.','He imitates his brother’s clumsy wink. The joke works only for those who know the brother.'],rehearsal:['A rehearsal.','Alone at the mirror, he practises the joke for later.'],data:['“Session ended after 8 seconds.”','The same problem in analytics: did they give up, or find the answer at once?']};
    root.innerHTML=frame({title:'One eye closes',lead:'The face stays the same. Only the description changes.',controls:segments('layer','Description',[['thin','Thin'],['twitch','Twitch'],['wink','Wink'],['parody','Parody'],['rehearsal','Rehearsal'],['data','In your data']],'thin'),body:stage()+reading,foot:'The example comes from Gilbert Ryle, by way of Clifford Geertz.'});
    bind(root,settings,()=>{
      const layer=settings.layer,face=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="62" fill="${SKIN[0]}"/><path d="M-62 -6Q-60 -68 0 -68T62 -6Q40 -38 0 -36T-62 -6Z" fill="#5b2d3c"/><circle cx="22" cy="0" r="6" fill="${INK}"/>${line('M-32 2Q-22 9 -12 2',INK,5)}${line('M-20 28Q0 40 20 28',INK,4)}</g>`;
      const around={thin:'',twitch:box(420,190,120,14,GREY,3)+box(440,110,80,60,'#fff',4,`stroke="${INK}" stroke-width="3"`)+t(480,148,'02:40',19,RUST,mid+' '+bold),wink:figure(470,270,160,GREEN,SKIN[2])+line('M350 128Q400 100 440 122',RUST,3,'stroke-dasharray="4 8"')+bubble(500,50,100,40,520)+t(550,76,'got it',15,INK,mid),parody:[430,490,550].map((x,i)=>figure(x,270,[150,158,146][i],[GREEN,BLUE,ORANGE][i],SKIN[i+1])).join('')+t(490,88,'ha ha ha',20,RUST,mid+' '+bold),rehearsal:box(398,46,170,206,'#dbe8ee',12,`stroke="${INK}" stroke-width="5"`)+`<g transform="translate(966 0) scale(-1 1)" opacity=".75">${face(483,150,.9)}</g>`,data:box(390,70,210,150,'#fff',8,`stroke="${INK}" stroke-width="3"`)+line('M410 190L450 176L490 182L530 104L570 190',BLUE,4)+t(495,96,'8 s',20,RUST,mid+' '+bold)}[layer];
      scene(root,svg(640,290,'A face with one eye closed'+(layer==='thin'?'':', '+layers[layer][0].toLowerCase()),`${line('M30 276H610',GREY,2)}<path d="M200 276Q200 208 270 208T340 276Z" fill="${BLUE}"/>${face(270,140)}${around}`));say(root,...layers[layer]);
    });
  };

  /* Iceberg */
  const bergs={greeting:['A greeting',['A bow, a kiss, a nod','“How are you?”'],['Who greets first?','Is closeness friendly or rude?','Is the question a question?'],'Translating “Hi, Anna!” takes a second. Whether a bank may say it is the real decision.'],meal:['A meal',['Rice, bread, chopsticks','A time to eat'],['Who sits where, and who pays?','Does an empty plate ask for more?','May you refuse?'],'A delivery app can list the dishes and still get the sharing wrong.'],meeting:['A meeting',['An agenda, a clock','Slides and handshakes'],['Is the decision made here, or before?','May you contradict the boss?','What does silence mean?'],'A voting feature assumes that people will disagree in public.']};
  demos['cultural-iceberg']=root=>{
    const settings={topic:'greeting',depth:'surface'};
    root.innerHTML=frame({title:'What is under the waterline?',lead:'Look at the surface first, and guess. Then dive.',controls:segments('topic','Situation',Object.entries(bergs).map(([id,[name]])=>[id,name]),'greeting')+segments('depth','Look',[['surface','At the surface'],['deep','Below it']],'surface'),body:stage()+reading,foot:'After Gary Weaver’s iceberg, as described in Third Culture Kids. Examples are ours.'});
    bind(root,settings,()=>{
      const [name,seen,unseen,remark]=bergs[settings.topic],deep=settings.depth==='deep';
      scene(root,svg(640,400,`An iceberg. Above water: ${seen.join(', ')}.${deep?' Below: '+unseen.join(' '):''}`,`${box(0,0,640,130,'#eaf1fa')}${box(0,130,640,270,deep?'#4a6fa5':'#27406b')}<path d="M232 130L268 62L306 78L342 26L384 84L418 130Z" fill="#fff" stroke="#bcd0e6" stroke-width="2"/><path d="M180 130H470L540 222L486 318L380 384L262 366L148 286L112 200Z" fill="#dcebf8" opacity="${deep?.95:.13}"/>${line('M0 130Q40 122 80 130T160 130T240 130T320 130T400 130T480 130T560 130T640 130','#8fb2dc',4)}${t(24,40,'Seen and heard',14,INK,bold)}${seen.map((s,i)=>t(24,66+i*24,s,15)).join('')}${t(24,166,'Taken for granted',14,'#fff',bold)}${deep?unseen.map((s,i)=>t(326,206+i*50,s,17,INK,mid+' '+bold)).join(''):t(326,262,'?',84,'#8fb2dc',mid+' '+bold)}`));
      say(root,name+'.',deep?remark:'This much shows up in a guidebook, or in a list of texts to translate.');
    });
  };

  /* Context */
  const replies=[['“No. Friday is not possible. Monday is.”','Explicit.','Nothing is left to interpret, and some will find it blunt.',95],['“Friday looks tight. Would Monday work?”','Half and half.','The no is there, wrapped in an offer.',55],['“We will do our best. It is a busy week for everyone.”','Mostly unsaid.','Between people who share the code, this is a clear no. For anyone else it sounds like a yes.',15]];
  demos['context-in-communication']=root=>{
    const settings={way:'0',reader:'shares'};
    root.innerHTML=frame({title:'Can you finish by Friday?',lead:'Three replies with the same meaning. Then change who is reading.',controls:segments('way','Reply',[['0','Direct'],['1','Softened'],['2','Implied']],'0')+segments('reader','The reader',[['shares','Shares the context'],['new','Is new here']],'shares'),body:stage()+reading,foot:'Invented replies. Tone is learned, and yours may differ.'});
    bind(root,settings,()=>{
      const i=Number(settings.way),[text,name,note,words]=replies[i],shares=settings.reader==='shares',got=shares||i<2,w=words*4;
      const halves=text.length>42?[text.slice(0,text.indexOf('.')+1),text.slice(text.indexOf('.')+2)]:[text];
      scene(root,svg(640,240,`Reply: ${text} The reader understands ${got?'no':'yes'}.`,`${figure(70,226,150,BLUE,SKIN[4])}${figure(570,226,150,ORANGE,SKIN[1])}${bubble(120,30,370,74,140)}${halves.map((s,k)=>t(305,(halves.length>1?60:73)+k*24,s,16,INK,mid+' '+bold)).join('')}${bubble(500,24,70,38,556,got?'#dcefe6':'#fbe3d2')}${t(535,49,got?'No.':'Yes!',16,got?GREEN:RUST,mid+' '+bold)}${t(120,150,'in the words',13,BLUE)}${t(520,150,'in the situation',13,shares?GREEN:GREY,'text-anchor="end"')}${box(120,160,w,30,BLUE,4)}${box(120+w,160,400-w,30,shares?'#8fc2aa':'#fff',4,shares?'':`stroke="${GREY}" stroke-width="2" stroke-dasharray="6 5"`)}${t(320,216,shares?'The reader has both parts.':'The reader has only the words.',14,INK,mid)}`));
      say(root,got?name:'Misunderstood.',shares?note:i===2?'Without the context, a polite no becomes a promise. On Friday, someone will be angry.':i===1?'It still works, because the words carry enough.':'Direct wording is the safest for people who have just arrived.');
    });
  };

  /* Lewis */
  const styles={linear:['Linear-active','One topic at a time, as planned.','Helped by an agenda, a clock, and written decisions.',[320,46]],multi:['Multi-active','Topics overlap, and people matter more than the plan.','Helped by open time, and room to return to a topic.',[180,232]],reactive:['Reactive','Listen, think, then answer. Pauses are part of it.','Helped by papers in advance, and replies afterwards.',[460,232]]};
  demos['lewis-model']=root=>{
    const settings={style:'linear'};
    root.innerHTML=frame({title:'One hour, three meetings',lead:'The same four topics, handled in three styles.',controls:segments('style','Style',[...Object.entries(styles).map(([id,[name]])=>[id,name]),['places','Where countries sit']],'linear'),body:stage()+reading,foot:'The three types, and a selection of countries, after Lewis (2018), p. 35 and pp. 126–129. Our own drawing.'});
    bind(root,settings,()=>{
      if(settings.style==='places'){
        const A=[320,46],B=[110,236],C=[530,236],at=([x1,y1],[x2,y2],k)=>[x1+(x2-x1)*k,y1+(y2-y1)*k],dots=[['Germany, Switzerland',...A,0,-16,mid],['Hispanic America',...B,0,26,mid],['Vietnam',...C,0,26,mid],...[['Netherlands, Norway',.25],['France',.6],['Italy, Spain',.85]].map(([n,k])=>[n,...at(A,B,k),-14,4,'text-anchor="end"']),...[['Sweden, Finland',.3],['Canada',.52],['Japan',.85]].map(([n,k])=>[n,...at(A,C,k),14,4,'']),...[['Arab countries',.25],['India',.5],['China',.76]].map(([n,k])=>[n,...at(B,C,k),0,26,mid])];
        scene(root,svg(640,270,'A triangle with example countries along its sides',`<path d="M${A}L${B}L${C}Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>${t(320,104,'linear-active',13,BLUE,mid+' '+bold)}${t(192,218,'multi-active',13,RUST,mid+' '+bold)}${t(462,218,'reactive',13,GREEN,mid+' '+bold)}${dots.map(([n,x,y,dx,dy,anchor],i)=>`<circle cx="${x}" cy="${y}" r="${i<3?11:6}" fill="${[BLUE,RUST,GREEN][i]||INK}"/>${t(x+dx,y+dy,n,13,INK,anchor)}`).join('')}`));
        say(root,'An order, not a distance.','Lewis places many more. The steps between them are not measured, and any one person can sit anywhere.');return;
      }
      const s=settings.style,[name,text,help]=styles[s],colors=[BLUE,ORANGE,GREEN,RUST],row=y=>line(`M250 ${y}H620`,'#dde0ea',2);
      const blocks={linear:[0,1,2,3].map(i=>box(256+i*92,46+i*46,84,30,colors[i],6)).join(''),multi:[[0,256,110],[0,500,70],[1,300,190],[2,280,60],[2,390,150],[3,350,90],[3,520,96]].map(([i,x,w])=>box(x,46+i*46,w,30,colors[i],6)).join('')+line('M330 76L330 92M420 122L420 138M400 168L400 184M540 76V184',INK,2),reactive:[0,1,2].map(i=>box(256+i*122,46+i*46,60,30,'#fff',6,`stroke="${colors[i]}" stroke-width="3" stroke-dasharray="5 5"`)+box(330+i*122,46+i*46,40,30,colors[i],6)).join('')+box(560,184,56,30,'#fff',6,`stroke="${RUST}" stroke-width="3" stroke-dasharray="5 5"`)}[s];
      const small={linear:[110,70],multi:[36,200],reactive:[184,200]};
      scene(root,svg(640,270,`${name}: ${text}`,`<path d="M110 70L36 200H184Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>${Object.entries(small).map(([id,[x,y]])=>`<circle cx="${x}" cy="${y}" r="${id===s?15:9}" fill="${id===s?BLUE:MIST}"/>`).join('')}${t(110,42,'linear-active',13,INK,mid)}${t(44,236,'multi-active',13,INK,mid)}${t(184,236,'reactive',13,INK,mid)}${[61,107,153,199].map(row).join('')}${[0,1,2,3].map(i=>`<circle cx="236" cy="${61+i*46}" r="6" fill="${colors[i]}"/>`).join('')}${blocks}${t(250,250,'start',12,GREY)}${t(620,250,'one hour',12,GREY,'text-anchor="end"')}${s==='reactive'?t(256,34,'dashed: listening',12,GREY):''}`));say(root,text,help);
    });
  };

  /* Hofstede */
  const scales={power:['Power distance','Equals','Clear ranks',38,62,'Would people correct a doctor?'],self:['Individualism','We','I',35,66,'Whose name is on the account, a person’s or a family’s?'],drive:['Masculinity','Care, modesty','Contest, achievement',44,60,'Does your service rank people? The label itself is disputed.'],unknown:['Uncertainty avoidance','Let us see','Let us be sure',36,64,'What must people know before they dare to book?'],future:['Long-term orientation','Keep tradition','Prepare for change',42,63,'Is the reward today, or in ten years?'],joy:['Indulgence','Restraint','Enjoyment',40,61,'Does fun make it better, or less serious?']};
  demos['cultural-dimensions']=root=>{
    const settings={scale:'unknown',view:'average'};
    root.innerHTML=frame({title:'Two countries that do not exist',lead:'Look at the averages. Then look at the people.',controls:segments('scale','Scale',Object.entries(scales).map(([id,[name]])=>[id,name]),'unknown')+segments('view','Show',[['average','Averages'],['people','People']],'average'),body:stage()+reading,foot:'Both countries and all values are invented. The curves show the principle, and not measured data.'});
    bind(root,settings,()=>{
      const [name,from,to,a,b,question]=scales[settings.scale],people=settings.view==='people',X=v=>40+v*5.6,curve=(m,color)=>{let d=`M${X(0)} 220`;for(let v=0;v<=100;v+=2)d+=`L${X(v).toFixed(1)} ${(220-150*Math.exp(-((v-m)**2)/(2*18*18))).toFixed(1)}`;return `<path d="${d}L${X(100)} 220Z" fill="${color}" fill-opacity=".3" stroke="${color}" stroke-width="3"/>`;};
      scene(root,svg(640,285,`${name}: two countries ${people?'as overlapping groups of people':'as two average scores'}`,`${people?curve(a,BLUE)+curve(b,RUST):''}${line(`M${X(0)} 220H${X(100)}`,INK,3)}${[[a,BLUE,'Avalia'],[b,RUST,'Borduna']].map(([m,color,land])=>(people?line(`M${X(m)} 70V220`,color,2,'stroke-dasharray="5 6"'):figure(X(m),212,120,color,SKIN[1])+`<circle cx="${X(m)}" cy="220" r="8" fill="${color}"/>`)+t(X(m),people?56:80,land,15,color,mid+' '+bold)).join('')}${t(X(0),252,from,14)}${t(X(100),252,to,14,INK,'text-anchor="end"')}`));
      say(root,people?'Mostly overlap.':name+'.',people?'Meet one person from each country, and you could easily guess wrong.':`The averages differ. A better use of them is a question: ${question}`);
    });
  };

  /* Time */
  const pictures=[`<circle cx="50" cy="66" r="8" fill="#8a5a3c"/>${line('M14 78H86','#8a5a3c',5)}`,`${line('M14 78H86','#8a5a3c',5)}${line('M50 78V46',GREEN,5)}<path d="M50 52Q30 50 28 34Q48 34 50 52ZM50 48Q68 46 72 28Q52 30 50 48Z" fill="${GREEN}"/>`,`${line('M14 78H86','#8a5a3c',5)}${line('M50 78V44','#8a5a3c',9)}<circle cx="50" cy="32" r="24" fill="${GREEN}"/>`];
  demos['time-across-cultures']=root=>{
    const settings={system:'ltr',facing:'south'};
    root.innerHTML=frame({title:'Seed, sprout, tree',lead:'Lay the pictures in order of time. For the path of the sun, turn the person around.',controls:segments('system','Time runs',[['ltr','Left to right'],['rtl','Right to left'],['sun','East to west']],'ltr')+segments('facing','You are facing',[['south','South'],['north','North'],['east','East'],['west','West']],'south'),body:stage('narrow')+reading,foot:'Order by the sun as Norman describes it for some Aboriginal Australian communities.'});
    bind(root,settings,()=>{
      const {system,facing}=settings,way=system==='ltr'?'right':system==='rtl'?'left':{south:'right',north:'left',west:'away',east:'toward'}[facing];
      const spots={right:[[90,120],[205,120],[320,120]],left:[[320,120],[205,120],[90,120]],away:[[205,236],[205,126],[205,16]],toward:[[205,16],[205,126],[205,236]]}[way],flow={right:[92,240,416,240],left:[416,240,92,240],away:[350,320,350,30],toward:[350,30,350,320]}[way],n={south:180,north:0,east:-90,west:90}[facing];
      scene(root,svg(510,420,`Seed, sprout, and tree in order, running ${({right:'left to right',left:'right to left',away:'away from you',toward:'towards you'})[way]}`,`${spots.map(([x,y],i)=>box(x,y,100,100,'#fff',8,`stroke="${INK}" stroke-width="2.5"`)+`<g transform="translate(${x} ${y})">${pictures[i]}</g>`).join('')}${arrow(...flow,RUST,4)}<ellipse cx="255" cy="388" rx="38" ry="17" fill="${BLUE}"/><circle cx="255" cy="384" r="16" fill="${SKIN[2]}"/><path d="M247 370L255 360L263 370Z" fill="${SKIN[2]}"/>${t(306,393,'you',14,GREY)}<g transform="translate(60 356)" opacity="${system==='sun'?1:.3}"><circle r="34" fill="#fff" stroke="${INK}" stroke-width="2"/><g transform="rotate(${n})"><path d="M0 -26L8 0H-8Z" fill="${RUST}"/><path d="M0 26L8 0H-8Z" fill="${GREY}"/></g></g>${system==='sun'?t(104,361,'red: north',12,GREY):''}`));
      say(root,{right:'Later is to the right.',left:'Later is to the left.',away:'Later is further away.',toward:'Later is closer to you.'}[way],system==='ltr'?'Usual for people who read from left to right. Turning around changes nothing.':system==='rtl'?'Usual for readers of Arabic and Hebrew. Arrows and progress bars should follow.':'The first picture lies in the east and the last in the west, wherever you turn.');
    });
  };

  /* Identity boxes */
  const boxes={'different-different':['Foreigner','What people expect is what they get. Mistakes are forgiven, and help is offered.'],'alike-different':['Hidden immigrant','People expect a local. Nobody explains anything, and every mistake looks like bad manners.'],'different-alike':['Adopted','At home here in every way, and still asked where they are really from.'],'alike-alike':['Mirror','Nothing to explain. This is the only box most services are designed for.']};
  demos['look-alike-think-alike']=root=>{
    const settings={look:'alike',think:'different'};
    root.innerHTML=frame({title:'Who gets help, and who gets judged?',lead:'Compare one person with the people around them.',controls:segments('look','They look',[['alike','Alike'],['different','Different']],'alike')+segments('think','They think',[['alike','Alike'],['different','Differently']],'different'),body:stage()+reading,foot:'After Pollock and Van Reken’s cultural identity model. Colours stand for looks, and patterns for ways of thinking.'});
    bind(root,settings,()=>{
      const {look,think}=settings,person=(x,h,odd)=>{const cx=x,cy=242-h-26,different=odd&&think==='different';return figure(x,250,h,odd&&look==='different'?ORANGE:BLUE,SKIN[1])+`<circle cx="${cx}" cy="${cy}" r="21" fill="#fff" stroke="${INK}" stroke-width="2"/>`+(different?line(`M${cx-12} ${cy+7}L${cx-4} ${cy-8}L${cx+4} ${cy+7}L${cx+12} ${cy-8}`,RUST,4):line(`M${cx-11} ${cy-6}H${cx+11}M${cx-11} ${cy+5}H${cx+11}`,BLUE,4));};
      const cell=(l,k,x,y)=>{const on=l===look&&k===think;return box(x,y,118,82,on?BLUE:'#fff',8,`stroke="${on?BLUE:'#c5c9d8'}" stroke-width="2"`)+boxes[l+'-'+k][0].split(' ').map((word,i,all)=>t(x+59,y+(all.length>1?38:47)+i*19,word,14,on?'#fff':INK,mid+' '+bold)).join('');};
      scene(root,svg(690,280,`${boxes[look+'-'+think][0]}: looks ${look}, thinks ${think}`,`${line('M10 250H360',GREY,2)}${person(50,116,false)}${person(118,124,false)}${person(188,132,true)}${person(258,120,false)}${person(324,114,false)}${line('M166 264H210',RUST,5)}${t(496,26,'looks different',13,GREY,mid)}${t(622,26,'looks alike',13,GREY,mid)}${t(428,80,'thinks',13,GREY,'text-anchor="end"')}${t(428,96,'differently',13,GREY,'text-anchor="end"')}${t(428,172,'thinks',13,GREY,'text-anchor="end"')}${t(428,188,'alike',13,GREY,'text-anchor="end"')}${cell('different','different',437,40)}${cell('alike','different',563,40)}${cell('different','alike',437,132)}${cell('alike','alike',563,132)}`));
      const [name,text]=boxes[look+'-'+think];say(root,name+'.',text);
    });
  };

  /* Third culture */
  demos['third-culture']=root=>{
    const settings={part:'third',form:'one'};
    root.innerHTML=frame({title:'Where are you from?',lead:'See where the third culture sits. Then try to fit one life into a form.',controls:segments('part','Culture',[['first','First: home'],['second','Second: host'],['third','Third: in between']],'third')+segments('form','Form',[['one','One answer'],['many','The question you mean']],'one'),
      body:`<div class="culture-pair">${stage()}<div class="culture-form" data-form></div></div>${reading}`,foot:'The person is invented. The diagram follows the idea in Third Culture Kids, and is drawn differently.'});
    bind(root,settings,()=>{
      const part=settings.part,on=id=>part===id;
      scene(root,svg(420,290,'Two shores with a bridge between them. Highlighted: the '+part+' culture',`${box(0,0,420,290,'#eaf1fa',10)}<path d="M0 290V186Q60 170 112 196L126 290Z" fill="${on('first')?ORANGE:'#e3cdb8'}"/><path d="M420 290V186Q360 170 308 196L294 290Z" fill="${on('second')?GREEN:'#bdd3c8'}"/><path d="M34 176V136L62 112L90 136V176Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M332 180V126H388V180Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>${line('M326 126Q360 94 394 126',INK,3)}<path d="M104 196Q210 128 316 196" fill="none" stroke="${on('third')?BLUE:'#b5bad6'}" stroke-width="13"/>${line('M150 176V262M210 164V262M270 176V262',on('third')?BLUE:'#b5bad6',5)}${line('M112 266Q136 256 160 266T210 266T260 266T308 266','#8fb2dc',4)}${[[168,60],[210,72],[250,58]].map(([x,h],i)=>figure(x,[172,164,172][i],h,on('third')?[RUST,INK,BLUE][i]:'#9aa0bd',SKIN[i*2])).join('')}${t(62,222,'home',14,INK,mid+' '+bold)}${t(362,222,'host',14,INK,mid+' '+bold)}${t(210,44,'shared by those who cross',14,on('third')?BLUE:GREY,mid+' '+bold)}`));
      const field=(label,value,bad='')=>`<div class="${bad}"><span>${label}</span><b>${value}</b></div>`;
      root.querySelector('[data-form]').innerHTML=settings.form==='one'?`<h3>Profile</h3>${field('Country','Choose one ▾','bad')}<p>Mira: born in Oslo, Indian parents, school in Nairobi, now in Lisbon.</p>`:`<h3>Profile</h3>${field('Citizenship','Norway, India')}${field('Lives in','Portugal')}${field('Languages','Hindi, English, Norwegian')}${field('What should we call you?','Mira')}`;
      say(root,{first:'The first culture.',second:'The second culture.',third:'The third culture.'}[part],{first:'Usually the parents’ home, or the country in the passport.',second:'The place the family has moved to.',third:'Not a blend of the two shores, but what people on the bridge share.'}[part]+(settings.form==='one'?' The form has no box for that.':' Four clear questions are easier to answer than one vague one.'));
    });
  };

  /* Feedback: the reader presses the kettle's button. A run number cancels old timers when a setting changes. */
  const answers={none:['Silent','Nothing at all','Did it work? Most people press again.'],late:['Late','A lamp, after three seconds','Three seconds is long enough to doubt, and to switch it off by mistake.'],clear:['Clear','A lamp at once, and steam at the end','You know that it heard you, what it is doing, and when it is done.'],noisy:['Noisy','Everything, all the time','The one message that matters, “the water is ready”, is lost among the others.']};
  const kettle=(lit,steam,shout)=>`${box(150,236,260,16,'#c9ccdb',8)}<path d="M190 236L206 108Q280 74 354 108L370 236Z" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M206 128L160 108L150 126L199 172Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>${line('M360 130Q430 128 420 176T374 214',INK,11)}${box(262,72,36,18,INK,7)}<circle cx="280" cy="198" r="17" fill="${lit?ORANGE:'#dfe2ea'}" stroke="${INK}" stroke-width="3"/>${lit?[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return line(`M${(280+24*Math.cos(a)).toFixed(1)} ${(198+24*Math.sin(a)).toFixed(1)}L${(280+32*Math.cos(a)).toFixed(1)} ${(198+32*Math.sin(a)).toFixed(1)}`,ORANGE,3);}).join(''):''}${steam?[0,1,2].map(i=>line(`M${112+i*18} ${92-i*8}q-10 -14 0 -26t0 -26`,GREY,4)).join(''):''}${shout?[[24,24,130,'Hello!',120],[436,24,150,'Heating…',470],[452,100,150,'Still heating!',470],[14,150,124,'41 °C',100],[452,176,150,'42 °C!',470]].map(([x,y,w,text,tail])=>bubble(x,y,w,38,tail,SAND)+t(x+w/2,y+25,text,15,INK,mid+' '+bold)).join(''):''}`;
  demos.feedback=root=>{
    const settings={answer:'none'};let run=0,presses=0,state={};
    root.innerHTML=frame({title:'Did it hear you?',lead:'Press the kettle’s button. Then try another kettle.',controls:segments('answer','Kettle',Object.entries(answers).map(([id,[name]])=>[id,name]),'none'),
      body:`${stage()}<p class="kettle-press"><button type="button" data-press>Boil water</button></p>${reading}`,foot:'An invented kettle. The water boils in four seconds, whatever it tells you.'});
    const draw=()=>scene(root,svg(620,270,`A kettle. ${state.lit?'The lamp is on.':'The lamp is off.'}${state.steam?' It steams.':''}${state.shout?' It says five things at once.':''}`,kettle(state.lit,state.steam,state.shout)));
    const later=(ms,change,name,text)=>{const mine=run;setTimeout(()=>{if(mine!==run||!root.isConnected)return;Object.assign(state,change);draw();say(root,name,text);},ms);};
    bind(root,settings,()=>{run++;presses=0;state={};draw();const [name,what]=answers[settings.answer];say(root,name+'.',what+'. Press “Boil water”.');});
    root.querySelector('[data-press]').addEventListener('click',()=>{
      const id=settings.answer,remark=answers[id][2];presses++;
      if(id==='none'){say(root,`Pressed ${presses===1?'once':presses+' times'}.`,presses<3?'Nothing to see or hear.':remark);if(presses===1)later(4000,{},'It boiled a moment ago.','You could not have known. '+remark);return;}
      if(presses>1&&!state.done){say(root,'Pressed again.',id==='late'?'It had heard you the first time.':'It is already on.');return;}
      run++;presses=1;state={lit:id!=='late',steam:false,shout:id==='noisy'};draw();
      say(root,{late:'Pressed.',clear:'Heating.',noisy:'Heating. Heating. Heating.'}[id],{late:'Hm.',clear:'The lamp answered at once.',noisy:'It answered at once, and has not stopped.'}[id]);
      if(id==='late')later(3000,{lit:true},'The lamp is on.','It took three seconds to say so.');
      later(4000,{steam:id!=='late',lit:id!=='clear',done:true},id==='late'?'The lamp is still on.':'Ready.',remark);
    });
  };

  /* Swiss cheese: nine straight paths, stopped by the first slice without a hole at that height. */
  const holeSets=[[2,5,7,0,3],[2,5,1,3,8],[2,0,6,5,7],[3,8,1,5,0]];
  demos['swiss-cheese-model']=root=>{
    const settings={slices:'2',holes:'large'};
    root.innerHTML=frame({title:'How many get through?',lead:'Nine troubles start on the left. Each slice stops the ones that do not meet a hole.',
      controls:segments('slices','Safeguards',[['1','1'],['2','2'],['3','3'],['4','4']],'2')+segments('holes','Holes',[['large','Five in each'],['small','Three in each']],'large'),body:stage()+reading,foot:'After James Reason’s model, drawn our way. The holes and the four safeguards are invented.'});
    bind(root,settings,()=>{
      const n=Number(settings.slices),count=settings.holes==='large'?5:3,names=['Clear label','Checklist','Colleague','Alarm'],Y=i=>48+i*25,X=i=>140+i*95,sets=holeSets.slice(0,n).map(set=>set.slice(0,count));
      const stops=[0,1,2,3,4,5,6,7,8].map(i=>sets.findIndex(set=>!set.includes(i))),through=stops.filter(stop=>stop<0).length;
      const slice=i=>{const x=X(i);return `<path d="M${x} 38L${x+34} 26V266L${x} 278Z" fill="${SAND}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>${sets[i].map(h=>`<ellipse cx="${x+17}" cy="${Y(h)}" rx="12" ry="10" fill="#8a6a2c"/>`).join('')}${t(x+17,300,names[i],13,INK,mid)}`;};
      const paths=stops.map((stop,i)=>stop<0?arrow(30,Y(i),560,Y(i),RUST,4):line(`M30 ${Y(i)}H${X(stop)-5}`,GREY,2.5)+line(`M${X(stop)-5} ${Y(i)-6}V${Y(i)+6}`,GREY,3)).join('');
      scene(root,svg(680,312,`${n} slices of cheese. ${through} of 9 troubles get through.`,`${Array.from({length:n},(_,i)=>slice(i)).join('')}${paths}<g>${t(618,132,through,44,through?RUST:GREEN,mid+' '+bold)}${t(618,156,'of 9 get',13,INK,mid)}${t(618,173,'through',13,INK,mid)}</g>`));
      say(root,through?`${through} of 9.`:'None of them.',through?(n===1?'One safeguard is only as good as its holes.':'Each slice stops some, and the holes still line up in places.'):'The holes no longer line up. They will move, so tomorrow may be different.');
    });
  };

  /* Learned helplessness */
  const blames={scold:['Scolding','Error 14: invalid entry.','“I am so bad at this.”'],vague:['Vague','Something went wrong.','“Was it me?”'],helpful:['Helpful','Please write the year with four digits, such as 1990.','“Ah, of course.”']};
  demos['learned-helplessness']=root=>{
    const settings={message:'scold',tries:3};
    root.innerHTML=frame({title:'Who is to blame?',lead:'A form wants four digits and gets two. Choose its message, and let the person try again.',
      controls:segments('message','Message',Object.entries(blames).map(([id,[name]])=>[id,name]),'scold')+range('tries','Attempt',1,5,3),body:stage()+reading,foot:'An invented person. The bars show the idea and are not measured.'});
    bind(root,settings,()=>{
      const id=settings.message,n=settings.tries,[name,message,thought]=blames[id],solved=id==='helpful'&&n>1,left=id==='helpful'?1:Math.max(.12,1-(n-1)*(id==='scold'?.22:.15)),gone=id==='scold'&&n===5;
      const words=message.split(' '),rows=[];words.forEach(word=>{if(!rows.length||(rows.at(-1)+' '+word).length>26)rows.push(word);else rows[rows.length-1]+=' '+word;});
      const colour=solved?GREEN:id==='helpful'?BLUE:RUST;
      scene(root,svg(660,300,`Attempt ${n}. The form says: ${solved?'Thank you':message}`,`${box(24,22,268,256,'#fff',12,`stroke="${INK}" stroke-width="2.5"`)}${t(48,58,'Year of birth',14,GREY)}${box(48,70,220,46,solved?'#e6f3ec':'#fff',7,`stroke="${colour}" stroke-width="2.5"`)}${t(62,101,solved?'1990':'90',21,INK,bold)}${(solved?['Thank you. That works.']:rows).map((row,i)=>t(48,144+i*21,row,15,colour,bold)).join('')}${box(48,218,104,38,INK,7)}${t(100,243,'Continue',14,'#fff',mid)}
        ${line('M330 262H636',GREY,2)}${[1,2,3,4,5].map(i=>{const h=id==='helpful'?70:70*Math.max(.12,1-(i-1)*(id==='scold'?.22:.15)),shown=i<=n&&!(solved&&i>2);return shown?box(338+i*24-24,262-h,16,h,i===n||(solved&&i===2)?colour:MIST,3):'';}).join('')}${t(338,284,'willing to try',12,GREY)}
        ${gone?figure(590,262,112,'#c5c9d8','#dfe2ea'):figure(540,262,solved?146:112+left*30,solved?GREEN:BLUE,SKIN[1])}${bubble(410,26,216,50,gone?594:544)}${t(518,57,gone?'“I give up.”':solved?'“Done!”':thought,16,INK,mid+' '+bold)}`));
      say(root,solved?'Solved at the second attempt.':gone?'Gone.':name+'.',solved?'The message said what was needed, so nobody was to blame.':gone?'They will tell a friend that they are no good with computers. Nobody will tell the designer.':id==='helpful'?'It says what the form needs, and gives an example.':id==='scold'?`Attempt ${n}. The form calls the person wrong, and keeps the rule to itself.`:`Attempt ${n}. It is polite, and it teaches nothing.`);
    });
  };

  /* Flow */
  demos.flow=root=>{
    const settings={skill:3,challenge:7};
    root.innerHTML=frame({title:'Too easy, too hard, just right',lead:'Give the climber more skill, or a harder wall.',controls:range('skill','Skill',1,10,3)+range('challenge','Difficulty',1,10,7),body:stage()+reading,foot:'A simplified diagram after Csikszentmihalyi’s idea. The width of the path is our choice.'});
    bind(root,settings,()=>{
      const {skill,challenge}=settings,gap=challenge-skill,state=gap>2?'fear':gap<-1?'bored':'flow',X=v=>58+v*23,Y=v=>268-v*23,colour={fear:RUST,bored:GREY,flow:GREEN}[state];
      const holds=[],count=15-challenge;for(let i=0;i<count;i++)holds.push([388+((i*67+19)%196),262-i*(226/count),challenge>6?5:challenge>3?8:11]);
      const cx=470,cy=204,body={fear:[[cx-30,cy-46],[cx+34,cy-60],[cx-34,cy+46],[cx+6,cy+62]],flow:[[cx-32,cy-52],[cx+36,cy-40],[cx-28,cy+46],[cx+32,cy+38]],bored:[[cx-34,cy+6],[cx+34,cy+6],[cx-14,cy+58],[cx+14,cy+58]]}[state];
      const climber=body.map(([x,y],i)=>line(`M${cx} ${i<2?cy-16:cy+18}L${x} ${y}`,i<2?SKIN[2]:INK,9)).join('')+box(cx-14,cy-26,28,50,colour,12)+`<circle cx="${cx}" cy="${cy-40}" r="15" fill="${SKIN[2]}"/>`;
      scene(root,svg(660,310,`Skill ${skill}, difficulty ${challenge}: ${state==='flow'?'flow':state==='fear'?'worry':'boredom'}`,`${box(X(0),Y(10),230,230,'#fff')}<path d="M${X(0)} ${Y(0)}V${Y(2.5)}L${X(7.5)} ${Y(10)}H${X(10)}V${Y(8.5)}L${X(1.5)} ${Y(0)}Z" fill="#cfe6db"/>${line(`M${X(0)} ${Y(10)}V${Y(0)}H${X(10)}`,INK,2.5)}${t(X(2.6),Y(8.6),'worry',15,RUST,mid+' '+bold)}${t(X(7.8),Y(1.6),'boredom',15,'#626a83',mid+' '+bold)}${t(X(5),Y(5.35),'flow',15,GREEN,`${mid} ${bold} transform="rotate(-45 ${X(5)} ${Y(5.35)})"`)}${t(X(5),296,'skill →',13,INK,mid)}${t(36,Y(5),'difficulty →',13,INK,`${mid} transform="rotate(-90 36 ${Y(5)})"`)}<circle cx="${X(skill)}" cy="${Y(challenge)}" r="10" fill="${colour}" stroke="#fff" stroke-width="3"/>
        ${box(372,20,264,254,'#e9dfd3',6)}${holds.map(([x,y,r],i)=>`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r+3}" ry="${r}" fill="${[BLUE,ORANGE,GREEN,RUST][i%4]}" opacity=".75"/>`).join('')}${climber}${state==='bored'?t(cx+28,cy-52,'z z z',16,INK,bold):state==='fear'?t(cx+26,cy-52,'!',26,RUST,bold):''}`));
      say(root,{flow:'Flow.',fear:'Worry.',bored:'Boredom.'}[state],{flow:'Every move needs attention, and every move is possible.',fear:'The next hold is out of reach. Offer an easier route, or time to practise.',bored:'The hands climb and the mind is elsewhere. Offer a harder wall.'}[state]);
    });
  };

  /* Five stages of a move */
  const moving=[['Involvement','You know the shop, the shortcuts, and the names. It does not feel like a stage at all.','The same: there is nothing to notice yet.'],['Leaving','Mend what is broken, thank people, say goodbye, and find out about the other side.','You skip the goodbye and tell yourself that you never liked the place much.'],['Transit','Everything is in between. The raft carries what matters across.','The unfinished quarrels come along, and they are heavy.'],['Entering','You make mistakes and feel like a child. A guide helps.','It is hard to begin here with half your thoughts over there.'],['Re-engagement','You belong again, and may be the one who welcomes the next.','It can still happen. It usually takes longer.']];
  demos['stages-of-transition']=root=>{
    const settings={stage:'2',raft:'yes'};
    root.innerHTML=frame({title:'From one shore to the other',lead:'Follow the move. Then try it without the goodbye.',controls:segments('stage','Stage',moving.map(([name],i)=>[String(i),`${i+1}. ${name}`]),'2')+segments('raft','Said goodbye?',[['yes','Yes, built a raft'],['no','No, just left']],'yes'),body:stage()+reading,foot:'Stages and RAFT after David C. Pollock, in Third Culture Kids. The drawing is ours.'});
    bind(root,settings,()=>{
      const s=Number(settings.stage),raft=settings.raft==='yes',X=[176,168,330,498,600][s],feet=[196,196,214,196,196][s],crowd=(xs,color,on)=>xs.map((x,i)=>figure(x,196,[76,70,80][i],color,SKIN[i+1],on?'':'opacity=".35"')).join('');
      const logs=[['R','Reconcile'],['A','Affirm'],['F','Farewells'],['T','Think ahead']];
      const deck=x=>logs.map(([letter],i)=>box(x-64+i*32,212,30,22,'#b9824f',9,`stroke="${INK}" stroke-width="2"`)+t(x-49+i*32,229,letter,15,'#fff',mid+' '+bold)).join('');
      const sack=x=>`<path d="M${x-15} ${feet-86}Q${x-40} ${feet-78} ${x-40} ${feet-48}T${x-14} ${feet-34}Z" fill="#6c6470" stroke="${INK}" stroke-width="2.5"/>`;
      scene(root,svg(680,300,`Stage ${s+1}, ${moving[s][0]}, ${raft?'with':'without'} a raft`,`${box(0,0,680,300,s===2?'#dbe3f1':'#eaf1fa',10)}<path d="M0 300V196H206Q228 236 236 300Z" fill="${s<2?'#f3c48f':'#e8d8c6'}"/><path d="M680 300V196H452Q430 236 424 300Z" fill="${s>2?'#9fcdb5':'#cfded6'}"/>${line('M232 248Q256 238 280 248T328 248T376 248T428 248',s===2?'#6f93c4':'#a9c2e2',4)}${line('M236 272Q260 262 284 272T332 272T380 272T424 272','#a9c2e2',4)}<path d="M14 196V140L44 114L74 140V196Z" fill="#fff" stroke="${INK}" stroke-width="2.5" opacity="${s<2?1:.5}"/><path d="M640 196V136H672V196Z" fill="#fff" stroke="${INK}" stroke-width="2.5" opacity="${s>2?1:.5}"/>
        ${crowd([92,126],ORANGE,s<2)}${crowd(s===4?[560,524]:[590,560],GREEN,s>2)}${raft&&(s===1||s===2)?deck(s===1?276:X):''}${!raft&&s>0&&s<4?sack(X):''}${figure(X,feet,98,BLUE,SKIN[0])}${raft&&(s===1||s===2)?logs.map(([letter,word],i)=>t(76+i*176,s===1?40:40,`<tspan font-weight="650" fill="${RUST}">${letter}</tspan>&#160; ${word}`,15,INK,mid)).join(''):t(340,40,moving[s][0],17,INK,mid+' '+bold)}${!raft&&s===2?line('M286 214H374',INK,6):''}`));
      say(root,`${s+1}. ${moving[s][0]}.`,moving[s][raft?1:2]);
    });
  };

  /* Three kinds of time */
  demos['kinds-of-time']=root=>{
    const settings={kind:'clock',step:5};
    root.innerHTML=frame({title:'When do we leave?',lead:'Choose a kind of time. Then let it pass.',controls:segments('kind','Time',[['clock','By the clock'],['event','By the event'],['circle','In a circle']],'clock')+range('step','Let time pass',1,12,5),body:stage()+reading,foot:'Drawn after Lewis: buses that leave when full, and time as a pool to walk around. Numbers invented.'});
    const bus=(x,filled,seats=12)=>`${box(x,96,300,116,BLUE,16)}${box(x+14,110,272,44,'#fff',7)}${Array.from({length:seats},(_,i)=>i<filled?`<circle cx="${x+27+i*22.4}" cy="130" r="8" fill="${SKIN[i%5]}"/>${box(x+19+i*22.4,139,16,14,[ORANGE,GREEN,RUST][i%3],4)}`:box(x+19+i*22.4,139,16,14,'#e3e6f2',4)).join('')}${[62,238].map(dx=>`<circle cx="${x+dx}" cy="212" r="22" fill="${INK}"/><circle cx="${x+dx}" cy="212" r="8" fill="#fff"/>`).join('')}`;
    bind(root,settings,()=>{
      const {kind,step}=settings;
      if(kind==='circle'){
        const lap=step<=6?1:2,at=(step-1)%6,P=i=>{const a=-Math.PI/2+i*Math.PI/3;return [300+190*Math.cos(a),142+88*Math.sin(a)];},keep=[0,3,5];
        const [px,py]=P(at),marks=[0,1,2,3,4,5].map(i=>{const [x,y]=P(i),seen=lap===2||i<=at,chosen=lap===2&&i<=at&&keep.includes(i),dropped=lap===2&&i<=at&&!keep.includes(i);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${chosen?GREEN:dropped?'#eef0f5':seen?SAND:'#fff'}" stroke="${dropped?'#b5bad0':INK}" stroke-width="2.5"/>${t(x.toFixed(1),(y+6).toFixed(1),'ABCDEF'[i],16,chosen?'#fff':dropped?'#8b91a7':INK,mid+' '+bold)}`;}).join('');
        scene(root,svg(620,292,`A traveller on lap ${lap} around a pond with six tasks`,`${box(0,0,620,292,'#e7f1e8',10)}<ellipse cx="300" cy="142" rx="190" ry="88" fill="none" stroke="#d8c7a4" stroke-width="30"/><ellipse cx="300" cy="142" rx="146" ry="56" fill="#a9cbe8"/>${line('M240 134Q256 126 272 134T304 134',"#fff",3)}${line('M296 158Q312 150 328 158T360 158',"#fff",3)}${marks}${figure(px+(at===0||at===3?34:Math.cos(-Math.PI/2+at*Math.PI/3)*44),py+34,66,BLUE,SKIN[1])}${t(600,274,'lap '+lap,15,INK,'text-anchor="end" '+bold)}`));
        say(root,lap===1?'First lap: looking.':'Second lap: choosing.',lap===1?'Nothing is lost by waiting. Each question will come round again.':at<5?'Green ones are worth doing. Some have quietly dropped away.':'Three tasks remain, and nobody has regretted a hurried yes.');return;
      }
      const clock=kind==='clock',minute=54+step-1,hour=minute>=60?9:8,m=minute%60,left=clock?minute>=60:step===12,riders=clock?Math.min(5,Math.ceil(step/2)):step,late=clock&&minute>60;
      const a=(m/60)*2*Math.PI-Math.PI/2,h=((hour+m/60)/12)*2*Math.PI-Math.PI/2;
      scene(root,svg(620,292,clock?`${hour}:${String(m).padStart(2,'0')}. The bus has ${left?'left':'not left'}, with ${riders} of 12 seats taken`:`${riders} of 12 seats taken. The bus is ${left?'leaving':'waiting'}`,`${box(0,0,620,292,'#eef1f8',10)}${box(0,234,620,58,'#c9ccd8')}${line('M20 262H600','#fff',4,'stroke-dasharray="26 20"')}${box(84,84,6,150,INK)}${clock?`<circle cx="87" cy="66" r="42" fill="#fff" stroke="${INK}" stroke-width="4"/>${[0,1,2,3].map(i=>{const q=i*Math.PI/2;return line(`M${(87+33*Math.cos(q)).toFixed(1)} ${(66+33*Math.sin(q)).toFixed(1)}L${(87+37*Math.cos(q)).toFixed(1)} ${(66+37*Math.sin(q)).toFixed(1)}`,INK,3);}).join('')}${line(`M87 66L${(87+20*Math.cos(h)).toFixed(1)} ${(66+20*Math.sin(h)).toFixed(1)}`,INK,5)}${line(`M87 66L${(87+31*Math.cos(a)).toFixed(1)} ${(66+31*Math.sin(a)).toFixed(1)}`,RUST,3)}`:box(38,30,98,62,'#fff',8,`stroke="${INK}" stroke-width="4"`)+t(87,56,riders+' of 12',18,INK,mid+' '+bold)+t(87,78,'seats taken',12,INK,mid)}
        ${bus(left?288:170,riders)}${left?[0,1,2].map(i=>line(`M${268-i*8} ${130+i*28}H${220-i*10}`,GREY,4)).join(''):''}${late?figure(150,234,84,RUST,SKIN[3])+t(150,140,'!',22,RUST,mid+' '+bold):''}${t(600,40,left?(clock?'9:00: it leaves':'full: it leaves'):clock?`leaves at 9:00`:'leaves when full',16,left?GREEN:INK,'text-anchor="end" '+bold)}`));
      say(root,clock?`${hour}:${String(m).padStart(2,'0')}.`:left?'Full.':`${12-riders} ${12-riders===1?'seat':'seats'} left.`,clock?(late?'Seven seats are empty, and someone has just missed it.':left?'It leaves on the dot, with seven seats empty.':'Everyone can plan, because the bus does not care who is coming.'):left?'The bus leaves, and nobody has been left behind. Nobody could say when, either.':'The driver waits. There is time to talk.');
    });
  };

  Object.assign(sketches,{
    feedback:`<svg x="85" y="2" width="160" height="126" viewBox="130 60 310 200">${kettle(true,false,false)}</svg>${[0,1].map(i=>line(`M${72-i*18} 44q-8 -11 0 -21t0 -21`,GREY,4)).join('')}`,
    'swiss-cheese-model':[0,1,2].map(i=>`<path d="M${74+i*72} 22L${104+i*72} 12V110L${74+i*72} 120Z" fill="${SAND}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>${[[66,1],[36+i*8,0],[96-i*10,0]].map(([y])=>`<ellipse cx="${89+i*72}" cy="${y}" rx="8" ry="7" fill="#8a6a2c"/>`).join('')}`).join('')+arrow(30,66,300,66,RUST,4),
    'learned-helplessness':[58,44,30,17,8].map((h,i)=>box(52+i*24,112-h,17,h,i===4?RUST:MIST,3)).join('')+figure(232,114,82,'#c5c9d8',SKIN[1])+bubble(214,2,96,24,240)+t(262,19,'Sorry…',13,INK,mid+' '+bold),
    flow:`<path d="M70 114V88L190 12H250V28L112 114Z" fill="#cfe6db"/>${line('M70 12V114H262',INK,3)}<circle cx="164" cy="56" r="11" fill="${GREEN}"/><circle cx="104" cy="30" r="8" fill="${RUST}"/><circle cx="224" cy="94" r="8" fill="${GREY}"/>`,
    'stages-of-transition':`<path d="M0 130V88H86Q100 104 104 130Z" fill="#f3c48f"/><path d="M330 130V88H244Q230 104 226 130Z" fill="#9fcdb5"/>${line('M112 118Q126 111 140 118T168 118T196 118T220 118','#6f93c4',4)}${figure(165,94,72,BLUE)}${[0,1,2,3].map(i=>box(125+i*20,93,19,14,'#b9824f',6,`stroke="${INK}" stroke-width="2"`)).join('')}${figure(52,88,54,ORANGE,SKIN[2])}${figure(278,88,54,GREEN,SKIN[1])}`,
    'kinds-of-time':`<circle cx="66" cy="65" r="38" fill="#fff" stroke="${INK}" stroke-width="4"/>${line('M66 65V40M66 65L82 74',RUST,5)}${box(122,42,88,44,BLUE,8)}${box(130,49,72,17,'#fff',4)}${[0,1,2,3].map(i=>`<circle cx="${140+i*17}" cy="58" r="6" fill="${SKIN[i]}"/>`).join('')}<circle cx="142" cy="88" r="9" fill="${INK}"/><circle cx="190" cy="88" r="9" fill="${INK}"/><ellipse cx="270" cy="66" rx="40" ry="28" fill="#a9cbe8" stroke="#d8c7a4" stroke-width="10"/>${figure(270,48,38,BLUE)}`,
    'people-map':[[118,'#eef0f8'],[88,PALE],[58,MIST],[30,'#a9adea']].map(([r,f])=>`<ellipse cx="165" cy="118" rx="${r*1.3}" ry="${r*.95}" fill="${f}"/>`).join('')+figure(165,122,58,BLUE),
    'body-percentiles':line('M40 32H290',RUST,7)+[62,74,82,90,102].map((h,i)=>figure(70+i*48,122,h,i>1?BLUE:'#c5c9d8',i>1?SKIN[i]:'#dfe2ea')+(i>1?line(`M${76+i*48} ${122-h*.7}V${122-h*1.12}`,BLUE,4):'')).join(''),
    'pointing-distance':`<circle cx="60" cy="66" r="13" fill="${BLUE}"/>${line('M84 66H196',GREY,3,'stroke-dasharray="6 8"')}<circle cx="246" cy="66" r="42" fill="${ORANGE}"/><circle cx="246" cy="66" r="8" fill="${RUST}"/>`,
    'perceptual-grouping':[0,1,2,3,4,5].flatMap(i=>[0,1,2].map(j=>`<circle cx="${60+i*34+Math.floor(i/2)*22}" cy="${32+j*34}" r="10" fill="${BLUE}"/>`)).join(''),
    'affordances-and-signifiers':`<svg x="90" y="4" width="84" height="122" viewBox="60 20 190 292">${door('handle')}</svg><svg x="186" y="4" width="84" height="122" viewBox="60 20 190 292">${door('plate')}</svg>`,
    'natural-mapping':[0,1,2,3].map(i=>`<circle cx="${96+(i%2)*46}" cy="${42+Math.floor(i/2)*46}" r="19" fill="${i===1?'#f38b31':'#3b4060'}"/><circle cx="${212+(i%2)*32}" cy="${49+Math.floor(i/2)*32}" r="11" fill="${i===1?'#f38b31':'#aeb4cc'}"/>`).join(''),
    'mental-models':`<circle cx="100" cy="65" r="42" fill="#fff" stroke="${INK}" stroke-width="3"/>${line('M100 65L126 42',RUST,6)}${line('M176 106L226 46H296',BLUE,5)}${line('M176 106L204 28H296',ORANGE,4,'stroke-dasharray="3 8"')}`,
    'action-cycle':[0,1,2,3,4,5,6].map(i=>{const a=-Math.PI/2-i*2*Math.PI/7;return `<circle cx="${(165+66*Math.cos(a)).toFixed(1)}" cy="${(66+46*Math.sin(a)).toFixed(1)}" r="13" fill="${i===0?SAND:i<4?BLUE:ORANGE}"/>`;}).join(''),
    constraints:`${box(60,40,64,52,'#aeb4cc',8)}<path d="M124 50H142L154 66L142 82H124Z" fill="${BLUE}"/>${box(196,22,88,88,'#fff',9,`stroke="${INK}" stroke-width="3"`)}<path d="M218 46H246L260 66L246 86H218Z" fill="${INK}"/>`,
    'slips-and-mistakes':[0,1,2].map(i=>box(44+i*88,42,66,46,i===2?RUST:'#cfe6db',9)).join('')+arrow(113,65,128,65,GREEN,3)+arrow(201,65,216,65,RUST,3)+line('M241 54L263 76M263 54L241 76','#fff',5),
    'memory-in-the-world':`<circle cx="104" cy="66" r="40" fill="${MIST}"/>${t(104,74,'58••',24,BLUE,mid+' '+bold)}${box(180,34,106,64,SAND,3,'transform="rotate(3 233 66)"')}${t(233,75,'5814',28,INK,mid+' '+bold+' transform="rotate(3 233 66)"')}`,
    'levels-of-processing':teapot(165,72,.95,'#c8553d'),
    'three-needs':`<g fill-opacity=".3" stroke-width="3"><circle cx="140" cy="50" r="36" fill="${BLUE}" stroke="${BLUE}"/><circle cx="190" cy="50" r="36" fill="${RUST}" stroke="${RUST}"/><circle cx="165" cy="86" r="36" fill="${GREEN}" stroke="${GREEN}"/></g>`,
    'front-and-back-stage':box(40,10,250,110,'#fff1d9',4)+[0,1,2,3,4].map(i=>box(170+i*24,10,24,110,i%2?'#8f2f36':'#a83c43')).join('')+figure(104,118,86,INK,SKIN[1]),
    'social-norms':[56,74,62,70].map((h,i)=>box(46+i*42,112-h,30,h,'#c9ccdb',2)).join('')+box(232,70,44,42,ORANGE,2)+line('M36 46H294',BLUE,2,'stroke-dasharray="6 6"')+arrow(254,64,254,34,RUST,4),
    'rites-of-passage':box(30,12,90,106,'#ffe7cf')+box(120,12,90,106,'#5b618f')+box(210,12,90,106,PALE)+figure(75,116,72,ORANGE)+figure(165,116,72,'#fff')+figure(255,116,72,BLUE),
    'personal-space':[[150,'#e6e9f5'],[96,PALE],[56,MIST],[26,'#a9adea']].map(([r,f])=>`<ellipse cx="110" cy="66" rx="${r}" ry="${Math.min(r,64)}" fill="${f}"/>`).join('')+`<circle cx="110" cy="66" r="11" fill="${BLUE}"/><circle cx="196" cy="66" r="11" fill="${ORANGE}"/>`,
    'thick-description':[104,226].map((x,i)=>`<circle cx="${x}" cy="66" r="42" fill="${SKIN[i*3]}"/><circle cx="${x+15}" cy="60" r="4.5" fill="${INK}"/>${line(`M${x-23} 61Q${x-15} 67 ${x-7} 61`,INK,4)}${line(i?`M${x-14} 84Q${x} 96 ${x+16} 80`:`M${x-13} 86H${x+13}`,INK,3)}`).join(''),
    'cultural-iceberg':box(0,48,330,82,'#4a6fa5')+'<path d="M128 48L150 14L170 26L186 8L212 48Z" fill="#fff"/><path d="M104 48H234L256 82L216 122H140L84 88Z" fill="#dcebf8" opacity=".85"/>',
    'context-in-communication':bubble(46,22,112,56,70)+t(102,56,'No.',22,INK,mid+' '+bold)+bubble(176,22,112,56,266)+t(232,56,'Hmm…',22,INK,mid+' '+bold),
    'lewis-model':`<path d="M165 18L80 112H250Z" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="165" cy="18" r="12" fill="${BLUE}"/><circle cx="80" cy="112" r="12" fill="${RUST}"/><circle cx="250" cy="112" r="12" fill="${GREEN}"/>`,
    'cultural-dimensions':`<path d="M40 108Q100 106 130 44T220 108Z" fill="${BLUE}" fill-opacity=".35" stroke="${BLUE}" stroke-width="3"/><path d="M110 108Q170 106 200 44T290 108Z" fill="${RUST}" fill-opacity=".3" stroke="${RUST}" stroke-width="3"/>`,
    'time-across-cultures':pictures.map((p,i)=>`<svg x="${42+i*84}" y="16" width="76" height="76" viewBox="0 0 100 100">${box(2,2,96,96,'#fff',8,`stroke="${INK}" stroke-width="3"`)}${p}</svg>`).join('')+arrow(284,112,48,112,RUST,4),
    'look-alike-think-alike':[70,118,166,214,262].map((x,i)=>figure(x,122,76,BLUE,SKIN[1])+`<circle cx="${x}" cy="28" r="13" fill="#fff" stroke="${INK}" stroke-width="2"/>`+(i===3?line(`M${x-7} 32L${x-2} 23L${x+3} 32L${x+8} 23`,RUST,3):line(`M${x-6} 25H${x+6}M${x-6} 31H${x+6}`,BLUE,3))).join(''),
    'third-culture':`<path d="M20 130V92Q60 84 92 98L98 130Z" fill="${ORANGE}"/><path d="M310 130V92Q270 84 238 98L232 130Z" fill="${GREEN}"/>${line('M88 98Q165 58 242 98',BLUE,9)}${figure(144,77,44,RUST,SKIN[2])}${figure(178,75,48,INK,SKIN[0])}`
  });
})();
