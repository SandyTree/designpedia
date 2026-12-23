/* Demonstrations for reflective-content.js. The hillside library and all other examples are invented; none are taken from Schön's cases. */
(() => {
  const {demos,sketches,frame,segments,range,bind}=window.DesignpediaPatternDemos;
  const {INK,BLUE,RUST,SAND,PALE,MINT,GREY,at,path,box,dot,text,times,picture,person,plant,arrow}=window.DesignpediaSceneArt;
  const split='<div class="scene-split"><div class="scene-stage" data-stage></div><div class="scene-side" data-side aria-live="polite"></div></div>';
  const show=(root,stage,side)=>{root.querySelector('[data-stage]').innerHTML=stage;root.querySelector('[data-side]').innerHTML=side;};
  const facts=pairs=>`<dl class="scene-facts">${pairs.map(([term,words])=>`<div><dt>${term}</dt><dd>${words}</dd></div>`).join('')}</dl>`;
  const names=options=>Object.entries(options).map(([id,[name]])=>[id,name]);
  const tree=(x,y,s=1)=>at(x,y,s,path('M0 0V-40','#6a4a30',6)+dot(0,-58,24,MINT,`stroke="${INK}" stroke-width="2.5"`)+dot(-15,-42,15,MINT,`stroke="${INK}" stroke-width="2.5"`)+dot(16,-42,15,MINT));

  /* 1. Conversation with the situation. A 24 m building at 15 units per metre, cut into the slope in equal levels. */
  const LENGTH=24,M=15;
  function hill(slope,levels,step){
    const tan=Math.tan(slope*Math.PI/180),ground=x=>214+(x-320)*tan,w=LENGTH*M/levels,room=3.1*M;
    const floors=Array.from({length:levels},(_,i)=>{const x=320-LENGTH*M/2+i*w;return {x,w,y:ground(x+w/2)};});
    const drop=levels>1?LENGTH*tan/levels:0,buried=LENGTH*tan/levels/2;
    const land=`<path d="M0 ${ground(0)}L640 ${ground(640)}V400H0Z" fill="#b9d8c4"/>`+path(`M0 ${ground(0)}L640 ${ground(640)}`,'#3f7d62',3);
    const kid=(x,y,pose)=>at(x,y,1.15*M/145,person('child',{pose,mood:'happy'})),adult=(x,y,who,pose)=>at(x,y,1.7*M/145,person(who,{pose}));
    const rooms=floors.map((f,i)=>{
      const under=ground(f.x+f.w);
      return (under>f.y?`<path d="M${f.x+f.w/2} ${f.y}H${f.x+f.w}V${under}Z" fill="#cfd4ec" stroke="${INK}" stroke-width="1.5"/>`:'')
        +box(f.x,f.y-room,f.w,room,'#fffaf0',INK,2.5,0)
        +times(Math.max(1,Math.floor(f.w/70)),k=>box(f.x+14+k*70,f.y-30,26,30,'#c9a57e',INK,1.3,0)+path(`M${f.x+14+k*70} ${f.y-20}h26M${f.x+14+k*70} ${f.y-10}h26`,INK,1))
        +adult(f.x+f.w*.68,f.y,['iris','noor','olav','sam'][i%4],i%2?'think':'down');
    }).join('');
    const joints=floors.slice(1).map((f,i)=>{const up=floors[i].y,h=f.y-up;if(h<2)return '';
      return step==='seat'?box(f.x-2,f.y-Math.min(h,.45*M*1.6),20,Math.min(h,.45*M*1.6),SAND,INK,1.8,1)+kid(f.x+30,f.y,'up')
        :step==='window'?box(f.x-3,f.y-room+3,8,Math.max(3,Math.min(h,room)-6),'#6fb1e8',INK,1.5,1)+(h>12?`<path d="M${f.x+5} ${f.y-room+5}L${f.x+80} ${f.y}H${f.x+30}L${f.x+5} ${f.y-room+Math.min(h,room)-4}Z" fill="${SAND}" opacity=".5"/>`:'')
        :path(`M${f.x} ${f.y}V${up}`,INK,6);}).join('');
    return {drop,buried,picture:picture(640,400,`Section through a hill with a slope of ${slope} degrees and a library on ${levels} ${levels===1?'level':'levels'}`,`<rect width="640" height="400" fill="#eaf1f8"/>${dot(560,56,24,SAND)}${land}${tree(56,ground(56),.9)}${tree(596,ground(596),.72)}${rooms}${joints}${path('M30 376H105M30 370V382M105 370V382',INK,2)}${text(67,364,'5 m',{size:13})}`)};
  }
  const metres=v=>(Math.round(v*10)/10).toFixed(1)+' m';
  function backTalk({drop,buried},slope,levels,step){
    if(slope<2)return ['The hill is hardly there, so it has little to say.','What could give this place an order, if the ground does not?'];
    if(levels===1)return buried<.5?['One long floor sits easily here. You could push a book trolley from end to end.','Is a flat floor worth more than the view down the hill?']
      :buried<1.6?[`One long floor digs ${metres(buried)} into the hill at the top and floats as high at the bottom. The back wall is going dark.`,'What belongs in a dark end? A cinema? The oldest books?']
      :[`Now one end is a cellar and the other stands ${metres(buried)} above the grass. You are fighting me.`,'Does this have to be one room?'];
    const size=metres(drop);
    if(drop<.12)return ['You have made levels that nobody can feel.','Why divide it?'];
    if(drop<.33)return [`Each step is only ${size}: too low to sit on, and just right to trip over.`,'Would fewer levels do more?'];
    if(drop<.62)return [step==='seat'?`${size} is about the height of a chair. People have already sat down on your steps, and now they face each other.`:step==='window'?`${size} is too low for a window. But it is about the height of a chair.`:`Each wall is ${size} high. That is about the height of a chair, did you see?`,'What if the edges are the reading room, and the floors are only the way there?'];
    if(drop<1.35)return [step==='window'?`A band of light, ${size} high, runs along the back of every level. The books no longer stand in the dark.`:step==='seat'?`The seat has a back now. A wall of ${size} hides a child who sits, but not a parent who stands.`:`A wall of ${size}: a child disappears behind it, and an adult can look over it.`,step==='window'?'Could the light decide where people read?':'Is this a library for children after all?'];
    if(drop<2.3)return [step==='window'?`With ${size} between levels, the sun reaches the middle of the room.`:`${size} is too high to see across and too low for a floor. The levels have stopped talking to each other.`,step==='window'?'Is the roof the real design here?':'One level more, or a gentler place on the hill?'];
    return [`${size} is almost a whole storey. You have drawn separate houses, one above the other.`,'What if they are houses, and the path between them is the library?'];
  }
  demos['reflective-conversation']=root=>{
    const settings={slope:12,levels:'1',step:'wall'},log=[];
    root.innerHTML=frame({title:'Put a library on a hill.',lead:'Make a move. The hill answers with something you did not plan.',
      controls:range('slope','Steepness',0,24,12,'°')+segments('levels','Divide the floor into',[[1,'1 level'],[2,'2'],[3,'3'],[4,'4'],[5,'5']],1)+segments('step','Use the edge as',[['wall','A wall'],['seat','A seat'],['window','A window']],'wall'),body:split,
      foot:'Drawn to scale: a 24-metre building with 3.1-metre rooms. An invented site, simplified. A real one also needs soil, water, and an engineer.'});
    bind(root,settings,changed=>{
      const levels=Number(settings.levels),h=hill(settings.slope,levels,settings.step),[answer,question]=backTalk(h,settings.slope,levels,settings.step);
      const move=!changed?'I will start with one long floor.':changed==='slope'?`What if the slope were ${settings.slope}°?`:changed==='levels'?`Let me try ${levels===1?'one level':levels+' levels'}.`:{wall:'Keep the edges as plain walls.',seat:'Let people sit on the edges.',window:'Let light in at the edges.'}[settings.step];
      if(changed&&log.at(-1)?.by===changed)log.pop();
      log.push({by:changed||'start',move,answer});
      show(root,h.picture,`<ol class="scene-log">${log.slice(-2).map(x=>`<li class="you">${x.move}</li><li class="back">${x.answer}</li>`).join('')}</ol>${facts([['A new question',question],...(levels>1&&h.drop>=.12?[['For wheels',`A gentle 1:20 ramp past each step would be about ${Math.round(h.drop*20)} m long.`]]:[])])}`);
    });
  };

  /* 2. Reflection-in-action */
  const pancake=(x,y,state,s=1)=>{const [fill,edge]={good:['#f0bf6c','#b9762b'],dark:['#6b3f22','#3b2010'],torn:['#f0bf6c','#b9762b'],pale:['#fbe6b8','#d9b56c'],batter:['#fdf1d0','#e0c98a']}[state];
    return at(x,y,s,(state==='torn'?`<path d="M-50 0Q-50 -20 -8 -21L4 -4L20 -20Q52 -16 50 2Q46 20 6 21L-4 8L-20 19Q-50 16 -50 0Z" fill="${fill}" stroke="${edge}" stroke-width="3"/>`:`<ellipse rx="50" ry="21" fill="${fill}" stroke="${edge}" stroke-width="3"/>`)+(state==='good'||state==='torn'?path('M-26 -4q8 -7 16 0M6 6q9 -7 18 0M-6 -11q6 -4 12 0',edge,2.5):state==='dark'?path('M-24 -4q8 -7 16 0M6 6q9 -7 18 0','#1d0f07',3):''));};
  const moves={
    none:['Choose what to do',''],
    same:['Do the same again','Another dark one. Doing it again tells you only that it was no accident.',['dark','dark'],8],
    heat:['Turn the heat down','Golden again. So the pan had grown hotter with each pancake. You did not know this about your pan until now.',['good','good'],4],
    butter:['Add more butter','It lets go of the pan, and it is still dark. The butter was not the reason, but now you can rule it out.',['dark','dark'],8],
    thin:['Pour a thinner one','It cooks through before it burns, almost. A crisp, dark lace. You did not ask for it, and somebody at the table wants another one.',['torn','dark'],8]
  };
  demos['reflection-in-action']=root=>{
    const settings={stage:'routine',move:'none'};
    root.innerHTML=frame({title:'The fourth pancake.',lead:'Follow the cook, and act while there is still batter in the bowl.',
      controls:segments('stage','Moment',[['routine','1. Routine'],['surprise','2. Surprise'],['act','3. Think and act'],['after','4. Afterwards']],'routine')+segments('move','What do you try?',Object.entries(moves).slice(1).map(([id,[name]])=>[id,name]),'none'),body:split,foot:'Invented example.'});
    const moveField=root.querySelectorAll('.heatmap-field')[1];
    bind(root,settings,changed=>{
      if(changed==='move'&&settings.stage!=='act'){root.querySelector('[data-set="stage"][data-option="act"]').click();return;}
      const {stage,move}=settings;moveField.hidden=stage!=='act';
      const n=['routine','surprise','act','after'].indexOf(stage),tried=n>=2&&move!=='none',result=moves[move][2]||[];
      const plate=['good','good','good',...(n>=2?['dark']:[]),...(tried?(n===2?result.slice(0,1):result):[]),...(n===3?(tried?[]:['dark','dark']):[])];
      const inPan=n===3?null:n===0?'good':tried?result[1]:'dark',flame=n>=2&&move==='heat'?9:n>=1?26:17,bowl=[26,18,tried?9:18,0][n];
      const scene=`<rect width="640" height="250" fill="#f6efe4"/><path d="M0 206H640V250H0Z" fill="#cfd4ec"/>${path('M0 206H640',INK,2.5)}`
        +at(100,250,1.38,person('olav',{pose:n===1?'think':n===3?'hips':'reach',mood:['calm','surprised',tried?'happy':'calm','calm'][n]}))
        +(n===3?'':times(4,i=>`<path d="M${224+i*26} 200q-9 -${flame*.6} 0 -${flame}q9 ${flame*.4} 0 ${flame}Z" fill="${i%2?RUST:'#e3a83c'}"/>`))
        +path('M150 160H200',INK,10)+`<path d="M196 152H334L322 176H208Z" fill="${INK}"/>`+(inPan?pancake(265,148,inPan,.95):'')
        +(n===1?path('M236 112q-10 -14 0 -26t0 -26M268 108q-10 -14 0 -26t0 -26M298 112q-10 -14 0 -26t0 -26',GREY,3)+text(196,62,'?!',{size:36,fill:RUST}):'')
        +`<path d="M376 150H474Q470 206 425 206T376 150Z" fill="#fff" stroke="${INK}" stroke-width="3"/>`+(bowl?`<path d="M380 ${176-bowl}H470L462 184Q448 200 425 200T388 184Z" fill="#fdf1d0"/>`:'')+text(425,140,n===3?'empty':'batter',{size:14,fill:'#646a7e'})
        +`<ellipse cx="566" cy="202" rx="66" ry="9" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+plate.map((p,i)=>pancake(566,190-i*15,p,.92)).join('');
      const bar=`<rect y="250" width="640" height="86" fill="#fff"/>${box(150,268,324,22,SAND,INK,1.5,11)}${text(312,284,'you can still change the result',{size:14})}${box(486,268,134,22,PALE,INK,1.5,11)}${text(553,284,'too late for these',{size:13})}${path('M150 306H620',GREY,2)}${dot([170,262,390,553][n],306,9,BLUE)}${text(312,328,'reflection-in-action',{size:13,fill:'#646a7e'})}${text(553,328,'on action',{size:13,fill:'#646a7e'})}`;
      const side=stage==='routine'?['Knowing-in-action','Pour, tilt, wait, flip. The hands know when. Ask the cook how, and you get a shrug: “You just see it.”']
        :stage==='surprise'?['“That’s odd.”','Same batter, same pan, same time, and it is burnt. What did the hands expect? What is different now?']
        :stage==='act'?(tried?[moves[move][0],moves[move][1]]:['Reflection-in-action','The bowl is half full, so a thought can still change dinner. Pick something to try.'])
        :['Reflection-on-action',tried?`The bowl is empty, and you look back: “${{same:'I repeated it instead of looking at it.',heat:'Next time I turn it down after the second one.',butter:'I changed the wrong thing, but I learned something.',thin:'The mistake was the best one. How did I do that?'}[move]}”`:'The bowl is empty, and half of them are burnt. You can still learn for next time, but not for this dinner.'];
      show(root,picture(640,336,`${side[0]}. ${plate.length} pancakes on the plate`,scene+bar),`<h3>${side[0]}</h3><p>${side[1]}</p>${stage==='act'&&tried?`<p><strong>What you tested:</strong> ${{same:'that it was only bad luck.',heat:'that the pan was getting hotter.',butter:'that the pan was too dry.',thin:'that it was a question of thickness.'}[move]}</p>`:''}`);
    });
  };

  /* 3. Reframing */
  const frames={
    speed:['A problem of speed',[430,96,196,206],'The counter is too slow.','A second till. Order ahead. Fewer kinds of bread.','People who come for a chat.'],
    waiting:['A problem of waiting',[196,120,250,182],'Standing outside is boring and cold.','A roof, a bench, a window where you can watch the bakers.','The baker, who still has the same rush.'],
    timing:['A problem of timing',[262,8,120,112],'Everybody comes at eight.','A second batch at ten. A warm shelf for early orders.','People who start work at nine and have no choice.'],
    place:['Not a problem at all',[14,96,420,206],'The queue is the only place where the street meets.','Keep it. Add a noticeboard, and somewhere to stand with a coffee.','People who cannot stand for long.']
  };
  const bakery=()=>`<rect width="640" height="320" fill="#e8eef6"/>`+box(-6,42,180,250,'#d8c6b2')+box(24,70,46,56,'#cfe3ee')+box(100,70,46,56,'#cfe3ee')+box(440,56,206,236,'#e9cfae')+`<path d="M440 92H646V118H440Z" fill="${RUST}" stroke="${INK}" stroke-width="2.5"/>`+text(542,82,'BAKERY',{size:22})+box(458,130,96,96,'#fff6df')+times(3,i=>`<ellipse cx="${480+i*27}" cy="212" rx="12" ry="8" fill="#d99a4c" stroke="${INK}" stroke-width="1.8"/>`)+at(508,228,.62,person('olav',{pose:'reach'}))+box(452,206,108,16,'#c9a57e')+box(572,130,52,162,'#a9805a')
    +path('M322 292V108',INK,6)+dot(322,64,38,'#fff',`stroke="${INK}" stroke-width="5"`)+path('M322 64V38',INK,3.5)+path('M322 64L303 75',INK,5)
    +path('M0 292H640',INK,3)+`<path d="M0 293H640V320H0Z" fill="#cfd4ec"/>`+tree(204,292,1.1)
    +[['iris',70,'point','happy'],['sam',118,'down','happy'],['noor',246,'think','tired'],['child',284,'up','happy'],['olav',356,'hips','tired'],['noor',402,'down','calm']].map(([who,x,pose,mood],i)=>at(x,294,who==='child'?.72:1,i===1?at(0,0,[-1,1],person(who,{pose,mood})):person(who,{pose,mood}))).join('');
  demos.reframing=root=>{
    const settings={frame:'speed'};
    root.innerHTML=frame({title:'What is the problem with this queue?',lead:'Move the frame. The street stays the same.',
      controls:segments('frame','See it as',names(frames),'speed'),body:split,foot:'Invented street.'});
    root.querySelector('[data-stage]').innerHTML=picture(640,320,'A queue outside a bakery at eight o’clock',`<defs><mask id="frame-mask"><rect width="640" height="320" fill="#fff"/><rect data-hole fill="#000" rx="4"/></mask></defs>${bakery()}<rect width="640" height="320" fill="#232638" opacity=".62" mask="url(#frame-mask)"/><rect data-edge fill="none" stroke="${SAND}" stroke-width="6" rx="4"/>`);
    bind(root,settings,()=>{
      const [name,[x,y,w,h],problem,tries,gone]=frames[settings.frame];
      root.querySelectorAll('[data-hole],[data-edge]').forEach(el=>Object.entries({x,y,width:w,height:h}).forEach(([k,v])=>el.setAttribute(k,v)));
      root.querySelector('[data-side]').innerHTML=`<p class="eyebrow">${name}</p><h3>“${problem}”</h3>${facts([['Now you try',tries],['Out of sight',gone]])}`;
    });
  };

  /* 4. Judging a move */
  function poster(move){
    const bright=move==='bright',turn=move==='turn';
    const sky=bright?'#f7c948':'#1f2657',ink=bright?'#232638':'#fff';
    const swimmer=`<g transform="${turn?'translate(120 176) rotate(118)':'translate(116 196)'}"><path d="M-46 6Q-14 -12 26 0" fill="none" stroke="#f0c7a8" stroke-width="13" stroke-linecap="round"/><path d="M-14 -4Q14 -34 44 -22" fill="none" stroke="#f0c7a8" stroke-width="9" stroke-linecap="round"/><circle cx="40" cy="0" r="12" fill="${RUST}"/><path d="M-22 -1L-6 -6" stroke="${RUST}" stroke-width="14" stroke-linecap="round"/></g>`;
    const sea=turn?'':`<path d="M0 206q15 -9 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V300H0Z" fill="${bright?'#f0a63a':'#3f56b8'}"/>`;
    const small=move==='outline';
    return `<svg width="230" height="300"><rect width="230" height="300" fill="${sky}"/>${bright||move==='title'?'':dot(178,54,20,SAND)+times(9,i=>dot(18+(i*67)%200,20+(i*41)%110,1.6,'#fff'))}${turn?`<path d="M0 262q15 -9 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V300H0Z" fill="#3f56b8"/>`:''}${swimmer}${sea}
      ${move==='title'?text(16,64,'NIGHT',{size:58,anchor:'start',fill:ink,weight:800})+text(16,116,'SWIM',{size:58,anchor:'start',fill:ink,weight:800}):text(16,48,'NIGHT',{size:26,anchor:'start',fill:ink,weight:800})+text(16,76,'SWIM',{size:26,anchor:'start',fill:ink,weight:800})}
      ${small?`<g fill="none" stroke="#fff" stroke-width="2.5">${times(4,i=>`<rect x="${10+i*4}" y="${250+i*4}" width="${122-i*8}" height="${40-i*8}"/>`)}</g><path d="M136 270l24 -10v20Z" fill="${RUST}"/>${times(5,i=>`<path d="M${176+i*9} 256l7 28" stroke="${SAND}" stroke-width="3"/>`)}`:''}${text(small?70:16,small?275:284,'Friday 21:00',{size:13,anchor:small?'middle':'start',fill:ink})}<rect width="230" height="300" fill="none" stroke="${INK}" stroke-width="3"/></svg>`;
  }
  const judged={
    title:['Make the title larger','Read it from across the street','yes','yes','The title reads from far away, and it now fills the sky like a moon.','Go on. There is no need to stop and explain it.'],
    turn:['Turn the swimmer','Save some space','no','yes','It saves no space at all. But the swimmer is diving now, and the poster has a story.','Keep it, and find out why it works. You may want to do it again.'],
    bright:['Make it bright','Stand out on the wall','yes','no','You cannot miss it. But the night is gone, and it looks like an advertisement for a beach.','The idea was right, and it reached further than you thought. How else could it stand out?'],
    outline:['Frame the date','Make the date easy to find','no','no','The date is harder to find among all the frames, and the calm has gone too.','Undo it, and ask what you believed. Perhaps “more marks means more attention”?']
  };
  demos['judging-a-move']=root=>{
    const settings={move:'title'};
    root.innerHTML=frame({title:'Did it work? And do you like it?',lead:'Make one change to a poster, and answer both questions.',
      controls:segments('move','Move',names(judged),'title'),body:'<div class="scene-split"><div class="scene-stage" data-stage></div><div><div class="scene-side" data-side aria-live="polite"></div></div></div>',foot:'Original poster, drawn for this page.'});
    bind(root,settings,()=>{
      const [name,intent,worked,liked,what,next]=judged[settings.move];
      const col=worked==='yes'?0:1,row=liked==='yes'?0:1;
      const grid=box(0,0,250,132,'#fff',INK,2,4)+path('M125 0V132M0 66H250',GREY,1.5)+`<rect x="${col*125}" y="${row*66}" width="125" height="66" fill="${row?'#ffd9b8':'#cfe9dc'}" stroke="${INK}" stroke-width="3"/>`+[['go on',0,0],['a gift',1,0],['too far',0,1],['think again',1,1]].map(([w,c,r])=>text(62+c*125,38+r*66,w,{size:16})).join('');
      show(root,picture(560,350,`The poster before and after: ${name.toLowerCase()}`,`<rect width="560" height="350" fill="#eef0f8"/>${at(22,40,1,poster(''))}${at(308,40,1,poster(settings.move))}${text(137,26,'before',{size:15,fill:'#646a7e'})}${text(423,26,'after',{size:15,fill:'#646a7e'})}${path('M262 190H298M288 180L298 190L288 200',INK,4)}`),
        `<p class="eyebrow">You wanted to</p><h3>${intent}</h3>${picture(372,172,`Did what you meant: ${worked}. Liked the result: ${liked}.`,at(116,34,1,grid)+text(178,24,'did it',{size:14,fill:'#646a7e'})+text(304,24,'did not',{size:14,fill:'#646a7e'})+text(108,72,'you like it',{size:14,anchor:'end',fill:'#646a7e'})+text(108,138,'you do not',{size:14,anchor:'end',fill:'#646a7e'}))}<p>${what}</p><p><strong>${next}</strong></p>`);
    });
  };

  /* 5. Design domains: [name, question for the building, overlay, question for a screen, overlay] */
  const mark=(d,fill='none')=>path(d,RUST,5,fill);
  const domains=[
    ['Use','Who does what here? Reading, playing, returning a book on the way home.',at(206,232,.44,person('child',{pose:'up',mood:'happy'}))+at(420,276,.6,person('noor',{pose:'think'}))+mark('M190 238H226M400 282H444'),'What did people come to do?',mark('M352 262H470V292H352Z')],
    ['Place','What is the ground like, and where does the light come from?',mark('M0 184L640 322')+dot(566,52,30,SAND,`stroke="${RUST}" stroke-width="5"`),'Where are people when they open it? On a bus, in the rain?',mark('M150 20H490V320H150Z')],
    ['Parts','Walls, steps, windows, shelves. Which ones does it need?',mark('M328 232V280M158 122V236M494 176V284')+mark('M250 200H300M390 246H480'),'Which buttons, fields, and pictures does it need?',mark('M170 262H290V292H170ZM352 262H470V292H352ZM170 96H470V122H170Z')],
    ['Space','What is next to what? How do you get from one room to the other?',mark('M170 224H312Q330 226 334 246T356 268H480'),'What comes first, and what is one step away?',mark('M320 60V250M320 250L306 234M320 250L334 234')],
    ['Form','What shape does it make? Soft, sharp, long, folded?',mark('M158 122H328V176H494V280H328V236H158Z'),'What shape does the whole page make when you squint?',mark('M170 140H470V246H170Z')],
    ['Structure','What holds it up, and holds back the earth?',mark('M158 150V236H190M328 230V280H362')+mark('M158 122H328M328 176H494'),'What is it built with, and what breaks without a network?',mark('M150 128H490M150 254H490')],
    ['Scale','How large is it beside a child, or a tree?',mark('M182 236V190M174 190H190M174 236H190')+mark('M92 212V118M82 118H102M82 212H102'),'Can a thumb reach it? Can tired eyes read it?',dot(411,277,26,'none',`stroke="${RUST}" stroke-width="5"`)],
    ['Cost','What does the hole in the hill cost, and who pays?',`<path d="M158 219L328 256V236H158ZM328 256L494 292V280H328Z" fill="${RUST}" opacity=".75"/>`,'What does each picture and each extra step cost, in time and in money?',`<path d="M170 140H470V246H170Z" fill="${RUST}" opacity=".45"/>`],
    ['Character','What kind of building does it feel like? A barn, a school, a home?',mark('M152 122L242 84L334 122')+mark('M322 176L410 138L500 176'),'Does it feel like a shop, a form, or a friend?',mark('M170 44H300V72H170Z')],
    ['Precedent','What does it remind you of? What did those people learn?',at(24,18,1,box(0,0,130,70,'#fff',RUST,4)+path('M14 56V44H40V32H66V20H92V56',INK,3)),'Who has solved this before, also outside screens?',at(18,20,1,box(0,0,112,84,'#fff',RUST,4)+path('M16 22H96M16 40H96M16 58H70',INK,3))],
    ['Drawing','What does this section show, and what does it hide?',mark('M20 344H120M20 334V354M120 334V354')+text(70,328,'5 m',{size:15,fill:'#8a3a05'}),'Is this a sketch or a promise? Do people know?',`<g transform="rotate(-14 320 190)">${box(190,160,260,60,'#fff',RUST,5,8)}${text(320,201,'only a sketch',{size:32,fill:RUST})}</g>`],
    ['Explaining','Can you say the idea in one sentence? “It goes down the hill with you.”',`<path d="M366 28H620V80H440L420 100V80H366Z" fill="#fff" stroke="${RUST}" stroke-width="4"/>`+text(493,60,'“It goes down with you.”',{size:18}),'Can you say what it is for in one sentence?',`<path d="M500 60H628V116H520L500 134Z" fill="#fff" stroke="${RUST}" stroke-width="4"/>`+text(564,84,'“It finds you',{size:16})+text(564,104,'a book.”',{size:16})]
  ];
  const section=()=>`<rect width="640" height="360" fill="#eaf1f8"/>${dot(566,52,26,SAND)}<path d="M0 184L640 322V360H0Z" fill="#b9d8c4"/>${path('M0 184L640 322','#3f7d62',3)}${tree(92,206,1)}`+`<path d="M158 122H328V236H158Z" fill="#fffaf0" stroke="${INK}" stroke-width="4"/><path d="M328 176H494V280H328Z" fill="#fffaf0" stroke="${INK}" stroke-width="4"/>`+path('M328 236V280',INK,8)+times(3,i=>box(236+i*28,200,24,36,'#c9a57e',INK,1.8,0))+times(4,i=>box(368+i*29,244,24,36,'#c9a57e',INK,1.8,0))+box(494,214,8,40,'#6fb1e8')+box(320,184,8,34,'#6fb1e8')+at(300,236,.5,person('iris'));
  const screen=()=>`<rect width="640" height="360" fill="#eaf1f8"/>${box(150,20,340,312,'#fff',INK,4,18)}${box(170,44,130,28,BLUE,BLUE,0,5)}${text(235,64,'Library',{size:17,fill:'#fff'})}${box(170,96,300,26,'#fff',GREY,2,13)}${text(190,114,'Find a book',{size:14,anchor:'start',fill:'#646a7e'})}${box(170,140,300,106,PALE,INK,2,6)}${times(9,i=>box(190+i*29,162+(i%3)*8,22,72-(i%3)*8,[RUST,SAND,MINT,BLUE][i%4],INK,1.8,1))}${box(170,262,120,30,'#fff',INK,2,6)}${text(230,282,'My loans',{size:14})}${box(352,262,118,30,BLUE,BLUE,0,6)}${text(411,282,'Reserve',{size:14,fill:'#fff'})}`;
  demos['design-domains']=root=>{
    const settings={thing:'building',lens:'0'};
    root.innerHTML=frame({title:'One drawing, twelve conversations.',lead:'Put on a lens, and see what there is to talk about.',className:'domain-lenses',
      controls:segments('thing','Look at',[['building','A small library'],['screen','A library app']],'building')+segments('lens','Lens',domains.map(([name],i)=>[i,name]),0),body:split,
      foot:'Short names of our own for the twelve domains. The questions, the app, and the building are ours too.'});
    bind(root,settings,()=>{
      const i=Number(settings.lens),d=domains[i],building=settings.thing==='building';
      show(root,picture(640,360,`${building?'A section through a small library on a slope':'A library app'}, seen through the lens: ${d[0].toLowerCase()}`,(building?section():screen())+d[building?2:4]),`<p class="eyebrow">Lens ${i+1} of 12</p><h3>${d[0]}</h3><p>${d[building?1:3]}</p>`);
    });
  };

  /* 6. Rule and exception: shapes on a 3 x 4 grid of 72 x 72 cells */
  const cells=(list)=>list.map(([x,y,w,h,f,r=0])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${r?`transform="rotate(${r} ${x+w/2} ${y+h/2})"`:''}/>`).join('');
  const orders={
    none:['No rule','Everything is interesting, so nothing is. You cannot say why any piece is where it is, and so you cannot say what to change.',
      cells([[22,30,58,96,BLUE,7],[104,18,88,44,SAND,-5],[186,84,44,120,RUST,11],[60,152,96,38,MINT,-9],[34,220,70,84,PALE,4],[128,232,84,30,BLUE,14],[112,92,40,44,RUST,-16]])+text(36,322,'jazz',{size:32,anchor:'start',weight:800})+text(140,292,'in the park',{size:16,anchor:'start'})],
    strict:['A strict rule','Three columns, four rows, one size. It is calm, and you can build on it. It is also the poster for a bank.',
      cells([[18,18,64,64,BLUE],[92,18,64,64,SAND],[166,18,64,64,BLUE],[18,92,64,64,MINT],[92,92,64,64,BLUE],[166,92,64,64,SAND],[18,166,64,64,BLUE],[92,166,64,64,MINT],[166,166,64,64,BLUE]])+text(18,284,'jazz',{size:44,anchor:'start',weight:800})+text(18,312,'in the park',{size:18,anchor:'start'})],
    once:['One break','A single square jumps. It is the only thing that moves, so it sounds like the solo. It works because the others stand still.',
      cells([[18,18,64,64,BLUE],[92,18,64,64,SAND],[18,92,64,64,MINT],[92,92,64,64,BLUE],[166,92,64,64,SAND],[18,166,64,64,BLUE],[92,166,64,64,MINT],[166,166,64,64,BLUE],[176,6,64,64,RUST,24]])+text(18,284,'jazz',{size:44,anchor:'start',weight:800})+text(18,312,'in the park',{size:18,anchor:'start'})],
    many:['Too many breaks','Seven squares jump, and nobody hears the solo. The rule is gone, and you are back where you began.',
      cells([[24,12,64,64,BLUE,-14],[92,24,64,64,SAND,9],[14,98,64,64,MINT,18],[92,92,64,64,BLUE],[172,84,64,64,SAND,-21],[18,166,64,64,BLUE],[98,174,64,64,MINT,13],[166,160,64,64,BLUE,-8],[176,8,64,64,RUST,24]])+text(18,284,'jazz',{size:44,anchor:'start',weight:800})+text(18,312,'in the park',{size:18,anchor:'start'})]
  };
  demos['start-with-a-discipline']=root=>{
    const settings={order:'none',grid:'off'};
    root.innerHTML=frame({title:'Find the solo.',lead:'Give the poster a rule. Follow it, and then break it.',
      controls:segments('order','Order',names(orders),'none')+segments('grid','Show the grid',[['off','Off'],['on','On']],'off'),body:'<div class="scene-split even"><div class="scene-stage" data-stage></div><div class="scene-side" data-side aria-live="polite"></div></div>',foot:'Original poster, drawn for this page.'});
    bind(root,settings,()=>{
      const [name,words,body]=orders[settings.order];
      const grid=settings.grid==='on'?`<g stroke="#e0218a" stroke-width="1.5">${[18,82,92,156,166,230].map(v=>`<path d="M${v} 0V336"/>`).join('')}${[18,82,92,156,166,230].map(v=>`<path d="M0 ${v}H248"/>`).join('')}</g>`:'';
      show(root,picture(400,376,`Jazz poster with squares: ${name.toLowerCase()}`,`<rect width="400" height="376" fill="#e4e7f2"/>${at(76,20,1,`<rect x="4" y="5" width="248" height="336" fill="#232638" opacity=".18"/><rect width="248" height="336" fill="#fffaf0"/><svg width="248" height="336" viewBox="0 0 248 336">${body}${grid}</svg>`)}`),`<h3>${name}</h3><p>${words}</p>${facts([['Ask of the part',{none:'Why is it tilted?',strict:'Does it follow the rule?',once:'Why this one?',many:'Which of these matters?'}[settings.order]],['Ask of the whole',{none:'What holds it together?',strict:'Would anyone stop to look?',once:'Is it still one poster?',many:'What was the rule?'}[settings.order]]])}`);
    });
  };

  /* 7. Seeing-as: one stair, five ways */
  const steps=(fill='#cfd4ec')=>`<path d="M60 270V240H150V206H240V172H330V138H420V104H580V270Z" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  const seen={
    stair:['A stair','A way up. You look at your feet, and hope that nobody has stopped halfway.','Keep it clear, even, and well lit.','Nothing. That is why it is hard to see anything new.',at(196,206,.8,person('sam',{legs:'walk'}))+at(376,138,.8,person('noor',{legs:'walk'}))],
    seat:['A seat','Each step is a bench, with a view of the ones below.','Make every second step deeper, and put wood on the sunny side.','People still need to get up. Leave a path at one side.',[[96,240,'iris'],[186,206,'noor'],[276,172,'sam'],[366,138,'olav']].map(([x,y,w])=>at(x+10,y+22,.76,person(w,{legs:'sit',mood:'happy'}))).join('')+box(60,234,90,8,'#c9a57e')+box(240,166,90,8,'#c9a57e')],
    shelf:['A shelf','Flat surfaces at five heights, and all of them can be reached.','Leave room for plants, parcels, and books to borrow.','Things fall off shelves. This one has people under it.',at(90,240,1,plant())+box(166,176,40,30,SAND)+box(208,184,24,22,RUST)+times(5,i=>box(252+i*13,132+(i%2)*6,11,40-(i%2)*6,[BLUE,RUST,MINT,SAND,PALE][i],INK,1.8,1))+at(372,138,1.1,plant())+box(450,62,54,42,SAND)+path('M477 62V104M450 78H504',INK,2)+at(544,104,.9,plant())],
    stage:['A stage','The top is a stage, and the steps are the seats, or the other way round.','Put a light on the landing, and a socket.','A stage has a back door. Where do the players come from?',`<path d="M500 0L430 104H572Z" fill="${SAND}" opacity=".6"/>`+at(500,104,.62,person('iris',{pose:'up',mood:'happy'}))+[[106,240,'sam'],[196,206,'child'],[286,172,'noor'],[368,138,'olav']].map(([x,y,w])=>at(x,y+18,.62,person(w,{legs:'sit',mood:'happy'}))).join('')],
    stream:['A stream','Something runs down here all day: water, light, sound, children.','Cut a channel along the edge, for rain or for marbles.','Water makes stone slippery. The rail has to come first.',`<path d="M580 92H414V126H324V160H234V194H144V228H54V270H72V240H156V206H246V172H336V138H426V104H580Z" fill="#6f93d6"/>`+path('M440 98H560M340 132H400M250 166H310M160 200H220M70 234H130','#fff',3)+`<path d="M356 126l14 -14l16 14Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+path('M348 126H394L386 136H356Z',INK,2.5,RUST)+at(116,240,.6,person('child',{pose:'up',mood:'happy'}))]
  };
  demos['seeing-as']=root=>{
    const settings={as:'stair'};
    root.innerHTML=frame({title:'What else is this stair?',lead:'Five steps outside a school. Choose what to see them as.',
      controls:segments('as','See it as',names(seen),'stair'),body:split,foot:'Invented place.'});
    bind(root,settings,()=>{const [name,words,then,not,body]=seen[settings.as];show(root,picture(640,320,`Five steps, seen as ${name.toLowerCase()}`,`<rect width="640" height="320" fill="#f6efe4"/><path d="M0 270H640V320H0Z" fill="#d9dced"/>${path('M0 270H640',INK,2.5)}${steps()}${body}`),`<h3>${name}</h3><p>${words}</p>${facts([['So you would',then],['What does not fit',not]])}`);});
  };

  /* 8. Virtual worlds: answers are 2 (shows it), 1 (partly), 0 (silent) */
  const worlds={
    sketch:['Sketch',{idea:[2,'Yes. Five more versions fit on the same page.'],fit:[0,'It is silent. Nobody knows if that is a chair or a sofa.'],feel:[1,'Partly. The lines suggest a mood, but it is yours.']},
      `<rect width="640" height="340" fill="#fffdf6"/>`+path('M96 282Q92 160 100 62Q300 54 536 66Q544 180 538 284Q300 276 92 286',INK,2.5)+path('M100 60Q298 58 540 62M330 64Q326 130 332 176Q420 170 470 178Q474 120 468 62',INK,1.8)+path('M180 276Q176 220 190 210Q230 200 262 214Q272 240 266 278M188 240Q226 232 266 244',INK,3)+path('M400 278V214Q400 196 424 196Q446 198 446 214V280M404 230H444M404 248H444M402 264H446',INK,2)+path('M228 206Q214 180 230 170Q246 176 240 204M222 214Q206 236 214 252',RUST,3)+path('M340 90Q300 150 250 176M352 100Q310 170 262 196','#d9a11c',2.5)+path('M476 288Q500 316 540 306',GREY,2)+text(556,300,'light?',{size:20,fill:RUST,anchor:'start'})],
    section:['Section to scale',{idea:[1,'Partly. You can change it, but you hesitate now that it has numbers.'],fit:[2,'Yes. The seat is 45 centimetres high, and the shelf ends at 1.80.'],feel:[0,'It is silent. A cosy corner and a cold one look the same.']},
      `<rect width="640" height="340" fill="#fff"/>`+times(20,i=>path(`M${i*34} 0V340`,'#e6e8f3',1))+times(11,i=>path(`M0 ${i*34}H640`,'#e6e8f3',1))+path('M100 60H540V280H100Z',INK,6)+box(330,60,140,110,'#cfe3ee')+box(180,236,90,44,'#fff')+box(402,132,48,148,'#fff',INK,2.5,0)+path('M402 169H450M402 206H450M402 243H450',INK,2)+at(226,280,1.02,person('noor',{legs:'sit'}))+path('M76 60V280M68 60H84M68 280H84M180 304H270M180 297V311M270 297V311M288 236V280M282 236H294M282 280H294',RUST,2)+text(48,176,'2.70',{size:15,fill:'#8a3a05'})+text(225,326,'1.10',{size:15,fill:'#8a3a05'})+text(316,264,'0.45',{size:15,fill:'#8a3a05'})],
    model:['Cardboard model',{idea:[2,'Yes. Move the wall with one finger, and look in from the side.'],fit:[1,'Partly. You see what is large and small, but not whether your knees fit.'],feel:[1,'Partly. Hold it to the window, and you can see where the sun falls.']},
      `<rect width="640" height="340" fill="#eef0f8"/><path d="M320 306L90 210L320 126L560 210Z" fill="#e2c79f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M90 210V96L320 20V126Z" fill="#d8b586" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M320 126V20L560 96V210Z" fill="#ecd6b3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M400 118V62L490 90V144Z" fill="#eef0f8" stroke="${INK}" stroke-width="3"/><path d="M400 150L490 178L350 246L262 208Z" fill="${SAND}" opacity=".75"/><path d="M170 208V186L240 160L300 184V206L232 234Z" fill="#c9a57e" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>${path('M170 186L232 212L300 184M232 212V234',INK,2.5)}<path d="M452 214V134L492 148V228Z" fill="#c9a57e" stroke="${INK}" stroke-width="2.5"/>${path('M452 160L492 174M452 186L492 200',INK,2)}${at(352,262,.42,person('noor'))}<path d="M640 236Q590 220 566 194Q552 178 566 172Q582 170 596 190L640 200Z" fill="#d99a6c" stroke="${INK}" stroke-width="2.5"/>`],
    tape:['Tape on the floor',{idea:[0,'It is slow. You move real chairs, and people begin to defend them.'],fit:[2,'Yes. Your knees hit the shelf. Now you know.'],feel:[2,'Yes. You sit there, and you hear the door behind you every time it opens.']},
      `<rect width="640" height="340" fill="#efe6d8"/><path d="M0 0H640V120H0Z" fill="#dfe3ee"/>${path('M0 120H640',INK,2)}${path('M120 316L190 166H520L590 316Z','#4c63d2',9,'none','stroke-dasharray="40 6"')}${path('M430 306L412 220H478L510 306Z','#4c63d2',7,'none','stroke-dasharray="26 6"')}${box(226,232,74,50,'#c9a57e')}${at(256,284,1.2,person('noor',{legs:'sit',pose:'think',mood:'surprised'}))}${box(526,20,74,140,'#a9805a')}${dot(538,94,4,SAND)}${path('M500 66Q486 86 500 106M484 54Q462 86 484 118',RUST,3.5)}${text(466,250,'shelf',{size:15,fill:'#3340a0'})}`]
  };
  const asks={idea:'Can I try many ideas quickly?',fit:'Does it fit a real body?',feel:'Would I want to sit there?'};
  demos['virtual-worlds']=root=>{
    const settings={world:'sketch',ask:'idea'};
    root.innerHTML=frame({title:'What does the drawing keep quiet about?',lead:'Ask four versions of the same reading corner the same question.',
      controls:segments('world','World',names(worlds),'sketch')+segments('ask','Your question',Object.entries(asks),'idea'),body:split,foot:'Invented room. The answers are our judgement.'});
    bind(root,settings,()=>{
      const [name,answers,body]=worlds[settings.world],[score,words]=answers[settings.ask];
      const row=Object.values(worlds).map(([other,a],i)=>{const s=a[settings.ask][0];return at(0,i*30,1,text(0,18,other,{size:14,anchor:'start',weight:other===name?750:500})+dot(170,13,9,s?BLUE:'#fff',`stroke="${BLUE}" stroke-width="2"`)+(s===1?`<path d="M170 4a9 9 0 0 1 0 18Z" fill="#fff"/>`:'')+text(192,18,['silent','partly','shows it'][s],{size:14,anchor:'start',fill:'#646a7e',weight:500}));}).join('');
      show(root,picture(640,340,`The reading corner as: ${name.toLowerCase()}`,body),`<p class="eyebrow">${name}</p><h3>${asks[settings.ask]}</h3><p>${words}</p>${picture(290,122,'How well each world answers this question',row)}`);
    });
  };

  /* Card sketches */
  const crop=(x,y,w,h,vb,body)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}">${body}</svg>`;
  Object.assign(sketches,{
    'reflective-conversation':`<path d="M0 44L330 122V130H0Z" fill="#b9d8c4"/>`+[[60,20],[130,38],[200,56]].map(([x,y])=>box(x,y,70,46,'#fffaf0',INK,2.5,0)).join('')+at(150,84,.2,person('noor'))+at(82,66,.2,person('iris'))+`<path d="M214 8H306V38H262L250 50V38H214Z" fill="${SAND}" stroke="${INK}" stroke-width="2.5"/>`+text(260,29,'what if…',{size:15}),
    'reflection-in-action':path('M20 92H86',INK,11)+`<path d="M82 82H252L238 108H98Z" fill="${INK}"/>`+pancake(167,76,'dark',1.2)+path('M140 44q-8 -10 0 -18t0 -18M176 42q-8 -10 0 -18t0 -18',GREY,3)+text(284,72,'?!',{size:38,fill:RUST}),
    reframing:crop(20,14,290,102,'180 90 460 215',bakery())+box(150,8,150,112,'none',RUST,6),
    'judging-a-move':crop(76,8,87,114,'0 0 230 300',poster(''))+crop(186,8,87,114,'0 0 230 300',poster('turn')),
    'design-domains':crop(14,6,206,118,'60 60 500 286',section())+dot(262,54,32,'none',`stroke="${INK}" stroke-width="6"`)+path('M284 78L308 106',INK,9)+text(262,62,'12',{size:24}),
    'start-with-a-discipline':['none','strict','once'].map((id,i)=>crop(34+i*92,12,78,106,'0 0 248 336',`<rect width="248" height="336" fill="#fffaf0"/>${orders[id][2]}`)).join(''),
    'seeing-as':['seat','shelf','stream'].map((id,i)=>crop(8+i*106,30,102,66,'50 10 540 270',steps()+seen[id][4])).join(''),
    'virtual-worlds':['sketch','section','model','tape'].map((id,i)=>crop(8+i*80,40,76,48,'60 0 540 340',worlds[id][2])).join('')
  });
})();
