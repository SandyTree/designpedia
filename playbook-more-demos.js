/* Demonstrations for playbook-more-content.js. The laundry room at Number 12, its residents, and all drawings are invented for Designpedia. */
(() => {
  const {demos,sketches,frame,segments,range,bind}=window.DesignpediaPatternDemos;
  const {INK,BLUE,RUST,SAND,PALE,MINT,GREY,at,path,box,dot,text,times,picture,person,lamp,machine,basket,note,stairs,arrow}=window.DesignpediaSceneArt;
  const {split,show,facts,story,wall}=window.DesignpediaPlaybookScenes;
  const QUIET='#646a7e',GREEN='#2d6a50',WARN='#8a3a05';
  const flip=body=>at(0,0,[-1,1],body);
  /* Arrowheads keep their size when the line gets thicker. */
  const head=(id,color)=>`<marker id="arrow-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${color}"/></marker>`;
  const lines=(x,y,words,o={})=>words.split('|').map((w,i)=>text(x,y+i*(o.size||14)*1.25,w,o)).join('');

  /* 1. Service blueprint */
  const columns=['Looks at the lamp','Carries the basket','Starts the machine','Waits upstairs','Fetches the clothes'];
  const blueprintRows=[
    ['Sam','what Sam does',[()=>at(58,92,.56,person('sam',{pose:'up',mood:'happy'}))+lamp(92,24,true,8),()=>at(52,92,.56,person('sam',{pose:'hold',legs:'walk'}))+at(60,40,.46,basket()),()=>at(66,34,.6,machine({busy:true}))+at(42,92,.56,person('sam',{pose:'reach'})),()=>at(48,92,.56,person('sam',{legs:'sit',mood:'happy'}))+box(38,64,34,28,PALE),()=>at(76,92,.56,flip(person('sam',{pose:'hold',mood:'happy'})))+at(38,40,.46,basket())]],
    ['In sight','what Sam can see',['A lamp by the door','Light on the stairs','A machine that is free','The lamp turns off','A note: “Thank you!”']],
    ['Out of sight','work behind it',['Olav changes the bulb','Olav keeps the stairs clear','Olav cleans the filter',null,'Iris moves forgotten clothes']],
    ['Support','what it all rests on',['Sensor on the machine','Building electricity','Repair contract','Sensor on the machine','House rules']]
  ];
  const faults={
    none:null,
    bulb:{path:[[2,0],[1,0],[0,0]],then:[0,1],title:'Sam goes down for nothing',words:'Olav did not know that the bulb had gone, because nobody had the task of telling him. The fault is in the third row, and the heavy basket is in the first.',fix:'Give the lamp a third state, or make one person check it on Mondays.'},
    contract:{path:[[3,2],[2,2],[1,2],[0,2]],then:[0,2],title:'Sam meets a broken machine',words:'The repair contract ended in the summer. Olav can clean a filter, and cannot open a motor. The lamp still says “free”, because an empty machine is what the sensor looks for.',fix:'Write the end date of the contract on the blueprint, and let Olav switch the lamp off.'}
  };
  demos['service-blueprint']=root=>{
    const settings={depth:'1',fault:'none'};
    root.innerHTML=frame({title:'What holds up an evening of laundry?',lead:'Open one layer at a time. Then let something fail.',
      controls:segments('depth','Show',[['1','Sam'],['2','+ in sight'],['3','+ out of sight'],['4','+ support']],'1')+segments('fault','What fails?',[['none','Nothing'],['bulb','The bulb'],['contract','The repair contract']],'none'),body:`<div class="scene-stage" data-stage></div><div class="scene-side blueprint-side" data-side aria-live="polite"></div>`,foot:story});
    bind(root,settings,changed=>{
      const fault=faults[settings.fault];
      if(changed==='fault'&&fault&&settings.depth!=='4')root.querySelector('[data-set="depth"][data-option="4"]').click();
      const depth=fault?4:Number(settings.depth),X=c=>118+c*150,Y=r=>r===0?34:162+(r-1)*84;
      const hit=(r,c)=>fault&&fault.path.some(([a,b])=>a===r&&b===c);
      const cell=(r,c,content)=>{
        const h=r===0?98:54,bad=hit(r,c),y=Y(r);
        if(content===null)return box(X(c),y,136,h,'none',GREY,1.5,6,'stroke-dasharray="5 5"')+text(X(c)+68,y+32,'nobody?',{size:13,fill:QUIET,weight:500});
        const words=typeof content==='string'?content:null,mid=words&&words.length>17?words.lastIndexOf(' ',Math.ceil(words.length/2)+3):-1;
        return box(X(c),y,136,h,bad?'#ffe0c4':['#fff','#fff2d2','#e4e7f8','#dcece5'][r],bad?RUST:INK,bad?3.5:1.5,6)+(words?lines(X(c)+68,y+(mid>0?24:32),mid>0?words.slice(0,mid)+'|'+words.slice(mid+1):words,{size:13.5}):at(X(c),y,1,content()));
      };
      const divider=(y,label)=>path(`M12 ${y}H${850-label.length*6.6}`,INK,1.5,'none','stroke-dasharray="7 5"')+text(854,y+5,label,{size:12.5,anchor:'end',fill:QUIET});
      const failLine=fault?fault.path.slice(0,-1).map(([r,c],i)=>{const next=fault.path[i+1][0];return path(`M${X(c)+68} ${Y(r)-1}V${Y(next)+(next===0?98:54)+9}`,RUST,4,'none','marker-end="url(#arrow-fault)"');}).join(''):'';
      const height=depth===1?172:depth===2?232:depth===3?316:410;
      show(root,picture(876,height,`Service blueprint with ${depth} of 4 layers${fault?'. '+fault.title:''}`,`<defs>${head('fault',RUST)}</defs><rect width="876" height="${height}" fill="#eef0f8"/>${columns.map((name,c)=>text(X(c)+68,24,name,{size:14})).join('')}${blueprintRows.slice(0,depth).map(([name,sub,cells],r)=>text(12,Y(r)+(r===0?46:26),name,{size:15,anchor:'start'})+text(12,Y(r)+(r===0?64:43),sub,{size:11.5,anchor:'start',fill:QUIET,weight:500})+cells.map((content,c)=>cell(r,c,content)).join('')).join('')}${depth>1?divider(147,'line of interaction'):''}${depth>2?divider(231,'line of visibility'):''}${failLine}${fault?dot(X(fault.path.at(-1)[1])+122,48,12,RUST)+text(X(fault.path.at(-1)[1])+122,54,'!',{size:17,fill:'#fff'}):''}`),
        fault?`<h3>${fault.title}</h3><p>${fault.words}</p><p><strong>A possible repair.</strong> ${fault.fix}</p>`:[
          '<h3>Five easy steps</h3><p>This is a user journey. It looks finished, and it is easy to believe that a lamp is all it takes.</p>',
          '<h3>What Sam meets</h3><p>Each step needs something to look at. When the lamp turns off, it tells Sam that the wash is done.</p>',
          '<h3>Olav appears three times</h3><p>Nobody had asked him. In the fourth column there is an empty cell: when a machine stops in the middle of a wash, no one has the job of noticing.</p>',
          '<h3>A sensor, a contract, and a few house rules</h3><p>The bottom row is the least visible and the hardest to change. Now choose something that fails, and follow it upwards.</p>'][depth-1]);
    });
  };

  /* 2. Value exchange map */
  const parties={sam:['Residents',350,218],company:['Housing company',350,38],olav:['Olav, caretaker',696,440],repair:['Repair firm',84,440],iris:['Iris, ground floor',350,360]};
  const kinds={money:['Money',RUST],work:['Work and things',BLUE],info:['Information',GREEN],goodwill:['Goodwill','#6b4a9e']};
  const exchange=paid=>[
    ['sam','company','money','rent'],['company','sam','work','the room'],
    ...(paid?[['company','olav','money','one hour a week']]:[]),['olav','sam','work','new bulbs'],['olav','sam','info','what is broken'],
    ['sam','olav','goodwill','thanks'],['olav','repair','info','fault reports'],['repair','sam','work','working machines',1],
    ['company','repair','money','contract'],['iris','sam','work','moves clothes'],['sam','iris','goodwill','company'],['olav','company','info','what residents say']
  ];
  demos['value-exchange-map']=root=>{
    const settings={kind:'all',version:'now'};
    root.innerHTML=frame({title:'Who gives, and who only gives?',lead:'Follow one kind of flow, or all of them. Then change the deal.',
      controls:segments('kind','Follow',[['all','Everything'],...Object.entries(kinds).map(([id,[name]])=>[id,name])],'all')+segments('version','The deal',[['now','As it is'],['paid','Pay Olav for an hour a week']],'now'),body:split,foot:story});
    bind(root,settings,()=>{
      const paid=settings.version==='paid',flows=exchange(paid),seen=flows.filter(f=>settings.kind==='all'||f[2]===settings.kind);
      const pairs={};
      const draw=([a,b,kind,label],i)=>{
        const [,x1,y1]=parties[a],[,x2,y2]=parties[b],key=[a,b].sort().join(),k=pairs[key]=(pairs[key]??-1)+1;
        const total=flows.filter(f=>[f[0],f[1]].sort().join()===key).length;
        const dx=x2-x1,dy=y2-y1,off=(k-(total-1)/2)*(total>2?36:Math.abs(dx)<20?52:44),len=Math.hypot(dx,dy),sign=a<b?1:-1,nx=-dy/len*sign,ny=dx/len*sign;
        /* Start and stop where the line leaves the two name boxes. */
        const trim=Math.min(80/Math.max(.001,Math.abs(dx/len)),30/Math.max(.001,Math.abs(dy/len)))+4;
        const ax=x1+dx/len*trim+nx*off,ay=y1+dy/len*trim+ny*off,bx=x2-dx/len*trim+nx*off,by=y2-dy/len*trim+ny*off;
        const along=total>2?.26+k*.24:[a,b].sort().join()==='company,olav'?(total>1?.41:.34):.5,t=sign>0?along:1-along,my=ay+(by-ay)*t;
        const w=label.length*6.9+10,mx=ax+(bx-ax)*t+(Math.abs(dx)<20&&off?Math.sign(nx*off)*(w/2-14):0);
        if(!seen.some(f=>f[0]===a&&f[1]===b&&f[2]===kind))return '';
        return path(`M${ax} ${ay}L${bx} ${by}`,kinds[kind][1],2.8,'none',`marker-end="url(#arrow-${kind})"`)+`<rect x="${mx-w/2}" y="${my-10}" width="${w}" height="19" rx="9" fill="#fff"/>`+text(mx,my+4.5,label,{size:12.5,fill:kinds[kind][1]});
      };
      const count=(who,side)=>flows.filter(f=>f[side]===who).length;
      const olavGives=count('olav',0),olavGets=count('olav',1);
      const names=Object.entries(parties).map(([id,[name,x,y]])=>{const mark=id==='olav'&&!paid;return box(x-72,y-20,144,40,id==='sam'?SAND:mark?'#ffe0c4':'#fff',mark?RUST:INK,mark?3:2,20)+text(x,y+5,name,{size:14});}).join('');
      const single={
        money:paid?['Money reaches Olav','It is a small line. It turns a favour into a task, so somebody will do it when Olav is on holiday.']:['Money goes round Olav','Rent goes in, and the contract goes out. The person who keeps the lamp alive is not on the drawing at all.'],
        work:['Three different people keep it running','The company provides the room. The daily work comes from Olav and Iris, and from a firm that nobody in the building has met.'],
        info:['All information passes through one person','If Olav is ill, the repair firm hears nothing, and the company does not either.'],
        goodwill:['Thanks are real, and they run out','Iris likes the company that comes with the work. Olav gets a wave on the stairs. Ask both of them if it is enough.']
      }[settings.kind];
      const main=paid?['Now it could last','One new arrow changes the picture. The company pays for an hour, and gets fewer complaints and earlier warnings in return.']:['The lamp rests on a favour',`Olav gives ${olavGives} things and gets ${olavGets}: thanks. That works while Olav enjoys it. It is a weak place to build a service on.`];
      const [title,words]=single||main;
      show(root,picture(780,476,`Map of exchanges between five parties. ${title}`,`<defs>${Object.entries(kinds).map(([id,[,c]])=>head(id,c)).join('')}</defs><rect width="780" height="476" fill="#fff"/>${flows.map(draw).join('')}${names}`),
        `<h3>${title}</h3><p>${words}</p>${facts([['Olav gives',flows.filter(f=>f[0]==='olav').map(f=>f[3]).join(', ')],['Olav gets',flows.filter(f=>f[1]==='olav').map(f=>f[3]).join(', ')]])}`);
    });
  };

  /* 3. Feedback with a delay: a proportional correction acting on what is felt now. */
  const hands={slow:['Gently',.09],quick:['Quickly',.24],wild:['As far as it goes',.6]},goal=38,step=.25,length=60;
  function shower(delay,gain){
    const wait=Math.max(1,Math.round(delay/step)),tap=[],felt=[];
    for(let i=0;i<=length/step;i++){
      felt.push(i<=wait?14:tap[i-wait]);
      const last=i?tap[i-1]:14;tap.push(Math.max(8,Math.min(60,last+gain*(goal-felt[i])*step)));
    }
    const calm=felt.findIndex((_,i)=>felt.slice(i).every(v=>Math.abs(v-goal)<=1.5)),hot=Math.max(...felt);
    let swings=0,side=0;felt.forEach(v=>{const s=v>goal+1.5?1:v<goal-1.5?-1:0;if(s&&s!==side){if(side)swings++;side=s;}});
    return {felt,tap,calm:calm<0||calm*step>length-3?null:calm*step,hot,swings};
  }
  demos['feedback-loops']=root=>{
    const settings={hand:'quick',delay:4};
    root.innerHTML=frame({title:'The shower that answers late.',lead:'Sam wants 38 degrees. Choose how long the water needs to arrive, and how hard Sam turns the tap.',
      controls:range('delay','Delay in the pipe',0,8,4,' s')+segments('hand','Sam turns the tap',Object.entries(hands).map(([id,[name]])=>[id,name]),'quick'),body:split,foot:'Calculated with a simple model of a tap and a pipe. A real shower also mixes and cools the water.'});
    bind(root,settings,()=>{
      const {felt,tap,calm,hot,swings}=shower(Number(settings.delay),hands[settings.hand][1]);
      const X=s=>210+s*7.2,Y=v=>300-(v-8)*5,curve=(list,color,width,extra='')=>path(list.map((v,i)=>`${i?'L':'M'}${X(i*step).toFixed(1)} ${Y(v).toFixed(1)}`).join(''),color,width,'none',extra);
      const end=calm===null,mood=hot>46?'surprised':end?'tired':'happy',water=hot>46?'#e0713a':end?'#6f93d6':'#7fb7e0';
      const room=`<rect width="172" height="340" fill="#dcebf5"/>${times(6,i=>path(`M0 ${i*56+20}H172`,'#fff',2))}${times(4,i=>path(`M${i*56+4} 0V340`,'#fff',2))}<path d="M0 306H172V340H0Z" fill="#b9c3dd"/>${path('M146 300V58Q146 40 128 40H92V56',INK,5)}${`<path d="M74 56H110L118 70H66Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`}${times(7,i=>path(`M${70+i*7.4} 76L${62+i*10.4} ${232+((i*29)%50)}`,water,3,'none','stroke-dasharray="12 8"'))}${at(34,304,1.14,person('sam',{pose:'reach',mood}))}${dot(146,196,12,'#fff',`stroke="${INK}" stroke-width="2.5"`)}${path('M146 196L154 188',RUST,4)}`;
      const chart=`${text(X(0),24,'°C',{size:13,fill:QUIET,anchor:'end'})}${[10,20,30,40,50,60].map(v=>path(`M${X(0)} ${Y(v)}H${X(60)}`,'#e4e6f0',1)+text(X(0)-6,Y(v)+4,v,{size:12,anchor:'end',fill:QUIET,weight:500})).join('')}<rect x="${X(0)}" y="${Y(goal+1.5)}" width="${X(60)-X(0)}" height="15" fill="#cfe8dc"/>${curve(tap,GREY,1.8,'stroke-dasharray="4 4"')}${curve(felt,RUST,3.5)}<rect x="${X(60)-66}" y="${Y(goal)-27}" width="66" height="17" fill="#fff" opacity=".85"/>${text(X(60)-2,Y(goal)-14,'just right',{size:13,anchor:'end',fill:GREEN})}${[0,15,30,45,60].map(s=>text(X(s),318,s+' s',{size:12,fill:QUIET,weight:500})).join('')}${path(`M${X(2)} 334H${X(6)}`,RUST,3.5)}${text(X(7),338,'on the hand',{size:12.5,anchor:'start'})}${path(`M${X(24)} 334H${X(28)}`,GREY,2,'none','stroke-dasharray="4 4"')}${text(X(29),338,'at the tap',{size:12.5,anchor:'start'})}`;
      const title=end?'It never settles':swings>1?'Too hot, too cold, and there at last':swings?'Too hot for a moment':calm>30?'Slow, and it gets there':'A comfortable shower';
      const words=end?'Each correction arrives after Sam has already made the next one. Sam works hard and makes it worse.':swings?'Sam turns the tap, feels nothing, and turns again. Then both turns arrive.':Number(settings.delay)<=1?'The water answers almost at once, so Sam can simply follow it.':'Sam corrects a little and waits. No surprises on the way.';
      show(root,picture(660,346,`${title}. The highest temperature is ${Math.round(hot)} degrees.`,`<rect width="660" height="346" fill="#fff"/>${room}${chart}`),
        `<h3>${title}</h3><p>${words}</p>${facts([['Comfortable',end?'not within a minute':`after ${Math.round(calm)} seconds`],['Hottest',Math.round(hot)+' °C'],['Swings past',swings?swings===1?'once':swings+' times':'never']])}`);
    });
  };

  /* 4. Backcasting */
  const landing=body=>wall(300,190,160)+body;
  const roads={
    back:[
      ['In ten years','Nobody carries laundry down four floors','There is a small shared washer on every second landing. It cleans and reuses its own water. Iris is 84 and still does her own washing.',landing(at(58,68,1,machine({busy:true}))+at(196,166,.92,flip(person('iris',{pose:'reach',mood:'happy'})))+box(232,40,50,60,'#dcebf5')),'What had to be there before?'],
      ['In five years','There is water and power on the landings','New pipes run through the stairwell. When they were laid, somebody had asked for a branch on each floor.',landing(path('M60 0V160M60 60H150M60 120H150','#6f93d6',10)+path('M80 0V160M80 74H150M80 134H150',RUST,4)+dot(156,60,7)+dot(156,120,7)+at(238,166,.92,flip(person('supplier',{pose:'point'})))),'What had to be decided before that?'],
      ['In two years','The branch is in the plans for new pipes','The pipes are old and will be changed anyway. The extra branches are one line in a drawing now, and very expensive later.',landing(box(34,30,150,106,'#fff')+path('M54 48V120M54 66H120M54 92H120M136 48H168V120H136Z',BLUE,2.5)+dot(120,66,9,'none',`stroke="${RUST}" stroke-width="3"`)+dot(120,92,9,'none',`stroke="${RUST}" stroke-width="3"`)+at(236,166,.92,flip(person('noor',{pose:'point',mood:'happy'})))),'What has to happen before that?'],
      ['On Monday','Ask when the pipes will be changed','One phone call to the housing company. And borrow a camping washer, and leave it on the second landing for a week.',landing(at(82,166,.96,person('noor',{pose:'think',mood:'happy'}))+box(150,38,120,46,'#fff',INK,2,14)+text(210,66,'“The pipes?”',{size:14})+path('M152 76L118 72',INK,2)+box(190,112,48,48,PALE)+dot(214,136,14,'#fff',`stroke="${INK}" stroke-width="2.5"`)),'']
    ],
    forward:[
      ['Today','A lamp by the stairs','It works, and people like it.',landing(box(70,36,90,60,'#fff')+lamp(115,66,true,13)+at(224,166,.92,flip(person('sam',{pose:'up',mood:'happy'})))),'What is the next improvement?'],
      ['In two years','A better lamp','It shows the time that is left on each machine.',landing(box(60,36,120,60,'#232638')+text(120,76,'0:24',{size:30,fill:SAND})+at(234,166,.92,flip(person('sam',{pose:'think'})))),'And then?'],
      ['In five years','An app for the lamp','Now you can see the time from the tram.',landing(box(76,22,72,124,'#fff',INK,3,10)+text(112,66,'0:24',{size:20})+box(88,90,48,22,BLUE,BLUE,1,5)+text(112,106,'Book',{size:13,fill:'#fff'})+at(224,166,.92,flip(person('maja',{pose:'reach'})))),'And then?'],
      ['In ten years','A very well-informed trip to the basement','Everything about the lamp is better. Iris is 84, and the stairs are the same. The pipes were changed along the way, and nobody asked for a branch.',landing(at(300,50,[-1,1],stairs(5,26,22))+at(112,166,.92,person('iris',{pose:'hold',mood:'tired'}))+at(120,92,.72,basket())+box(26,26,66,40,'#232638')+text(59,53,'0:24',{size:20,fill:SAND})),'']
    ]
  };
  demos.backcasting=root=>{
    const settings={way:'back',step:1};
    root.innerHTML=frame({title:'Which way do you walk?',lead:'Take the steps one at a time. Then walk the other way, and compare where you end.',
      controls:segments('way','Start from',[['forward','Today'],['back','A good future']],'back')+range('step','Steps',1,4,1),body:`<div class="road" data-stage></div><div class="scene-side" data-side aria-live="polite"></div>`,foot:story+' The technology is a guess.'});
    bind(root,settings,()=>{
      const back=settings.way==='back',n=Number(settings.step),road=roads[settings.way];
      const order=back?[3,2,1,0]:[0,1,2,3];
      root.querySelector('[data-stage]').innerHTML=order.map(i=>i<n?`<figure data-now="${i===n-1}"><svg viewBox="0 0 300 190" role="img" aria-label="${road[i][1]}">${road[i][3]}</svg><figcaption><small>${road[i][0]}</small>${road[i][1]}</figcaption></figure>`:`<figure class="road-empty"><span aria-hidden="true">${back?'←':'→'}</span><figcaption><small>${road[i][0]}</small>not known yet</figcaption></figure>`).join('');
      const [when,title,words,,question]=road[n-1];
      root.querySelector('[data-side]').innerHTML=`<p class="eyebrow">${when}</p><h3>${title}</h3><p>${words}</p>${question?`<p><strong>${question}</strong></p>`:back?'<p><strong>The big future has become a phone call.</strong> The step with the pipes would not have appeared on the way forwards.</p>':'<p><strong>Every step was sensible.</strong> Together they led to a better version of the same trip.</p>'}`;
    });
  };

  /* 5. World café: hosts stay, guests move so that nobody meets the same guest twice (multiplication in GF(4)). */
  const times4=(a,b)=>a&&b?[1,2,3][((a-1)+(b-1))%3]:0;
  const tables=[[176,114,'Queues',RUST],[484,114,'Carrying',BLUE],[176,322,'The room',GREEN],[484,322,'Neighbours','#6b4a9e']];
  const seatOf=(p,round)=>p<4?p:((p-4)%4)^times4(round,1+Math.floor((p-4)/4));
  const people=Array.from({length:16},(_,p)=>p);
  demos['world-cafe']=root=>{
    const settings={form:'cafe',round:'0'};
    root.innerHTML=frame({title:'How far does an idea travel?',lead:'Sixteen neighbours, one hour. Each colour is a topic that somebody has heard about.',
      controls:segments('form','Seating',[['one','One long table'],['cafe','World café']],'cafe')+segments('round','Round',[['0','First'],['1','Second'],['2','Third']],'0'),body:split,foot:'Speaking time is an hour divided equally. Real tables are never that fair.'});
    bind(root,settings,()=>{
      const cafe=settings.form==='cafe',round=Number(settings.round),heard=p=>[...new Set(Array.from({length:round+1},(_,r)=>seatOf(p,r)))];
      const face=(x,y,p,topics,host)=>{
        const r=15,n=topics.length;
        return (n===1?dot(x,y,r,tables[topics[0]][3]):topics.map((t,i)=>{const a=(i/n)*2*Math.PI-Math.PI/2,b=((i+1)/n)*2*Math.PI-Math.PI/2;return `<path d="M${x} ${y}L${x+r*Math.cos(a)} ${y+r*Math.sin(a)}A${r} ${r} 0 0 1 ${x+r*Math.cos(b)} ${y+r*Math.sin(b)}Z" fill="${tables[t][3]}"/>`;}).join(''))+dot(x,y,r,'none',`stroke="${INK}" stroke-width="${host?4:2}"`)+(host?`<path d="M${x-9} ${y-17}L${x-11} ${y-29}L${x-4} ${y-23}L${x} ${y-31}L${x+4} ${y-23}L${x+11} ${y-29}L${x+9} ${y-17}Z" fill="${SAND}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`:'');
      };
      let body;
      if(cafe)body=tables.map(([x,y,name,color],t)=>dot(x,y,47,'#fff',`stroke="${color}" stroke-width="4"`)+text(x,y+5,name,{size:14,fill:color})+people.filter(p=>seatOf(p,round)===t).map((p,i)=>{const a=(-90+i*90)*Math.PI/180;return face(x+Math.cos(a)*70,y+Math.sin(a)*(i%2?64:62),p,heard(p),p<4);}).join('')).join('');
      else body=box(100,158,460,68,'#fff',INK,2.5,12)+text(330,197,'Queues, carrying, the room, neighbours…',{size:14,fill:QUIET})+people.map(p=>{const top=p<8,x=130+(p%8)*57;return dot(x,top?132:252,15,p===2?RUST:p===5||p===12?'#d9a07c':'#d5d8e6',`stroke="${INK}" stroke-width="2"`);}).join('')+box(152,52,110,40,'#fff',INK,2,16)+text(207,77,'and another…',{size:13})+path('M236 92L244 114',INK,2);
      const met=p=>{const set=new Set();for(let r=0;r<=round;r++)people.forEach(q=>{if(q!==p&&seatOf(q,r)===seatOf(p,r))set.add(q);});return set.size;};
      const guests=people.slice(4),average=Math.round(guests.reduce((s,p)=>s+met(p),0)/guests.length),topics=heard(4).length;
      const side=cafe?[['Four small conversations','Everybody has a topic, and nobody has heard the others. The person with the crown is the host.'],['The guests move, the hosts stay','Each host tells the new guests what the table has found. Now there are two colours in every guest.'],['Three topics in every guest','Ideas from one table have reached all the others, carried by people. Hang up the sheets, and look for what returns on several of them.']][round]:[['One speaks, fifteen wait','The first twenty minutes go to queues, because the angriest person began.'],['The same three voices','Those who wait have started to think about dinner. The topic is still queues.'],['A full hour, and one topic','Some people had something to say about carrying. It never fitted in.']][round];
      show(root,picture(660,412,cafe?`Four tables with four people each, round ${round+1}`:`Sixteen people around one table, part ${round+1}`,`<rect width="660" height="412" fill="#eef0f8"/>${body}`),
        `<h3>${side[0]}</h3><p>${side[1]}</p>${facts([['Speaking time',cafe?'about 15 minutes each':'under 4 minutes each'],['Topics heard',cafe?`${topics} of 4 for each guest`:'mostly 1 of 4'],['Talked with',cafe?`${average} others, for each guest`:'whoever sits next to you']])}`);
    });
  };

  /* 6. Room plan, 10 by 6.7 metres, 60 units to a metre */
  const room={w:600,h:400};
  const setups={
    board:['One big table','Sit down and discuss','A few people lead, and the far end listens. The walls are behind everybody’s back.','A decision in a small group','Making anything',n=>{const L=Math.min(440,90+Math.ceil(n/2)*42);return [box(300-L/2,158,L,84,'#c9a57e'),Array.from({length:n},(_,i)=>{const k=Math.floor(i/2),per=Math.ceil(n/2);return [300-L/2+(k+.5)*L/per,i%2?262:138,i%2?0:180];})];}],
    rows:['Rows','Look at the front','Everybody can see the speaker, and nobody can see each other. The front wall is the only one in use.','A short talk','Hearing from the quiet ones',n=>{const cols=5;return [box(556,120,14,160,'#fff')+path('M563 130V270',BLUE,5),Array.from({length:n},(_,i)=>[440-Math.floor(i/cols)*76,88+(i%cols)*56,90])];}],
    islands:['Small tables','Work in groups of four','Each group owns a table and a piece of wall. The middle of the room is a crossing where people see what the others do.','Making, and a world café','One conversation for all',n=>{const T=Math.ceil(n/4),spots=[[130,116],[470,116],[130,284],[470,284],[300,200]].slice(0,T);return [spots.map(([x,y])=>box(x-27,y-27,54,54,'#c9a57e')).join(''),Array.from({length:n},(_,i)=>{const [x,y]=spots[i%T],a=Math.floor(i/T)*90*Math.PI/180;return [x+Math.cos(a)*46,y+Math.sin(a)*46,Math.floor(i/T)*90-90];})];}],
    walls:['Free walls','Stand up and show','No table to hide behind. Notes cover the walls, and people move with their ideas. Two stools wait in the middle for tired legs.','Ideas, sorting, and showing work','Writing long texts',n=>['',Array.from({length:n},(_,i)=>{const t=i/n*2*(480+280),wob=((i*37)%26);if(t<480)return [60+t+10,60+wob,0];if(t<760)return [540-wob,60+t-480+10,90];if(t<1240)return [540-(t-760)-10,340-wob,180];return [60+wob,340-(t-1240)-10,270];})]]
  };
  const plan=(id,n)=>{
    const [furniture,seats]=setups[id][5](n),walls=id==='walls'?4:id==='islands'?2:id==='rows'?1:0,tones=[SAND,PALE,MINT];
    const sheet=(i,k)=>{const f=tones[(i+k)%3];return k<2?box(56+i*62,k?386:5,46,9,f,INK,1.2,1):box(k===2?5:586,60+i*62,9,46,f,INK,1.2,1);};
    return `<rect width="600" height="400" fill="#f3ede2"/>${times(9,i=>path(`M${(i+1)*60} 0V400`,'#e8dfcf',1.5))}${id==='rows'?'':times(8,i=>walls>0?sheet(i,0):'')+times(8,i=>walls>1?sheet(i,1):'')+times(5,i=>walls>2?sheet(i,2)+sheet(i,3):'')}${furniture}${seats.map(([x,y,turn],i)=>`<g transform="translate(${x} ${y}) rotate(${turn})">${id==='walls'?'':box(-13,-2,26,18,'#fff',INK,1.5,5)}<ellipse rx="15" ry="8.500" fill="${[RUST,BLUE,'#6b8f82','#e3a83c'][i%4]}" stroke="${INK}" stroke-width="1.5"/>${dot(0,0,7,['#2a2433','#a04c22','#c9cbd8','#33203f'][(i*3)%4])}</g>`).join('')}${id==='walls'?dot(286,200,12,'#c9a57e',`stroke="${INK}" stroke-width="2"`)+dot(318,206,12,'#c9a57e',`stroke="${INK}" stroke-width="2"`):''}<rect x="2" y="2" width="596" height="396" fill="none" stroke="${INK}" stroke-width="5"/>`;
  };
  demos['workshop-room']=root=>{
    const settings={setup:'board',people:8};
    root.innerHTML=frame({title:'What is this room asking you to do?',lead:'Same room, 10 by 6.7 metres. Move the furniture, and invite more or fewer people.',
      controls:segments('setup','Arrangement',Object.entries(setups).map(([id,[name]])=>[id,name]),'board')+range('people','People',4,20,8),body:split,foot:'Seen from above. Room and furniture are simplified and drawn to about the same scale.'});
    bind(root,settings,()=>{
      const n=Number(settings.people),[name,asks,words,good,poor]=setups[settings.setup],area=66.7/n,shown=area.toFixed(1);
      const space=area>=10?'enough for everyone’s advice':area>=7.5?'fine for one kind of activity, says Corrigan':area>=5?'enough for the Playbook, tight for Corrigan':'too little for both sources';
      show(root,picture(600,400,`${name} with ${n} people, seen from above`,plan(settings.setup,n)),
        `<p class="eyebrow">${name}</p><h3>“${asks}.”</h3><p>${words}</p>${facts([['Good for',good],['Poor for',poor],['Space',`${shown} m² each: ${space}`]])}`);
    });
  };

  /* 7. Story arc */
  const beats=[
    ['Situation','Something is at stake','Thursday, half past nine in the evening. Sam has an interview tomorrow, and the only good shirt is dirty.','Sam washes a shirt. Nobody knows why it matters.',78,238,()=>wall(300,190,160)+box(30,24,70,58,'#39405f')+dot(80,42,9,SAND)+at(206,166,.92,flip(person('sam',{mood:'tired'})))+path('M118 62L132 54L140 62H150L158 54L172 62L166 80L160 76V122H130V76L124 80Z',INK,2.2,'#fff')+dot(148,98,7,'#a07a4a')],
    ['Person','Somebody to follow','Sam lives on the fourth floor, plans everything, and hates to ask for help.','A user on the fourth floor needs a shirt. We wait politely for the end.',196,204,()=>wall(300,190,160)+at(92,168,1.05,person('sam',{pose:'hips'}))+box(166,30,104,92,'#fff')+times(4,i=>path(`M178 ${52+i*18}H186M194 ${52+i*18}H${[252,240,256,230][i]}`,GREY,4)+path(`M177 ${51+i*18}l3 4l6 -8`,GREEN,2.5))],
    ['Obstacle','Something is in the way','Four floors down with the basket. Both machines are running. Up again. Down again at ten, and somebody was faster.','Sam wants a clean shirt, and gets one. That was quick, and already forgotten.',340,120,()=>wall(300,190,160)+at(22,74,.94,machine({busy:true}))+at(98,74,.94,machine({busy:true}))+at(300,60,[-1,1],stairs(4,24,25))+at(206,168,.86,person('sam',{pose:'hold',mood:'surprised'}))+at(214,96,.68,basket())],
    ['Change','One thing is different','The next Thursday there is a lamp by the stairs. Sam opens the door, looks, and puts the basket down again. It is not free yet.','Trouble, trouble, and then the story simply ends. What did you make?',462,58,()=>wall(300,190,160)+box(150,28,70,46,'#fff')+lamp(185,51,false,12)+at(84,168,.98,person('sam',{pose:'point',mood:'happy'}))+at(214,122,.8,basket())],
    ['Meaning','Why it matters','At eight the lamp turns green. Sam goes down once. The lamp did not wash the shirt. It gave the evening back.','A lamp was installed. The listeners nod, and ask what it cost.',590,150,()=>wall(300,190,160)+box(26,24,64,44,'#fff')+lamp(58,46,true,11)+at(150,168,.98,person('sam',{legs:'sit',mood:'happy'}))+box(140,116,34,46,PALE)+path('M214 50L228 42L236 50H246L254 42L268 50L262 68L256 64V110H226V64L220 68ZM241 42V30',INK,2.2,'#fff')]
  ];
  demos['story-arc']=root=>{
    const settings={beat:'0',keep:'yes'};
    root.innerHTML=frame({title:'Five parts of a story about a lamp.',lead:'Go through the parts. Then leave one out, and listen again.',
      controls:segments('beat','Part',beats.map(([name],i)=>[i,`${i+1}. ${name}`]),0)+segments('keep','This part',[['yes','Tell it'],['no','Leave it out']],'yes'),body:`<div class="scene-stage" data-stage></div><div class="road story-row" data-row></div><div class="scene-side" data-side aria-live="polite"></div>`,foot:story});
    bind(root,settings,()=>{
      const n=Number(settings.beat),keep=settings.keep==='yes',points=beats.map(([,,,,x,y])=>[x,y]);
      const curve=(list)=>list.map(([x,y],i)=>{if(!i)return `M${x} ${y}`;const [a,b]=list[i-1],m=(a+x)/2;return `C${m} ${b} ${m} ${y} ${x} ${y}`;}).join('');
      const kept=points.map((p,i)=>!keep&&i===n?null:p),flat=!keep;
      const told=kept.map((p,i)=>p&&flat?[p[0],n===2?218-(i*4):n===3&&i===4?150:p[1]]:p);
      root.querySelector('[data-stage]').innerHTML=picture(680,290,keep?'A curve that rises to the change and falls to the meaning':`The curve without ${beats[n][0].toLowerCase()}`,`<rect width="680" height="290" fill="#eef0f8"/>${text(22,30,'how much we want to know what happens',{size:13,anchor:'start',fill:QUIET})}${flat?path(curve(points),'#c3c7e6',2.5,'none','stroke-dasharray="5 6"'):''}${path(curve(told.filter(Boolean)),flat?RUST:BLUE,5)}${told.map((p,i)=>p?dot(p[0],p[1],i===n?14:10,i===n?BLUE:'#fff',`stroke="${INK}" stroke-width="2.5"`)+text(p[0],p[1]+(i===3?-22:34),beats[i][0],{size:14}):dot(points[i][0],points[i][1],13,'#fff',`stroke="${RUST}" stroke-width="2.5" stroke-dasharray="4 4"`)+text(points[i][0],points[i][1]+(i===3?-22:-22),'missing',{size:13,fill:WARN})).join('')}`);
      root.querySelector('[data-row]').innerHTML=beats.map(([name,,,,,,scene],i)=>!keep&&i===n?`<figure class="road-empty"><span aria-hidden="true">…</span><figcaption>${name}</figcaption></figure>`:`<figure data-now="${i===n}"><svg viewBox="0 0 300 190" aria-hidden="true">${scene()}</svg><figcaption>${name}</figcaption></figure>`).join('');
      root.querySelector('[data-side]').innerHTML=keep?`<h3>${beats[n][1]}</h3><p>${beats[n][2]}</p>`:`<h3>Without the ${beats[n][0].toLowerCase()}</h3><p>${beats[n][3]}</p>`;
    });
  };

  /* 8. Suitcase */
  const things={
    everyday:['Everyday things','A bag of clothes pegs','They are wooden, and one is mended with thread. Ruth hung out washing in eleven rented rooms, and took her pegs to each of them. The first thing she did was to find out where the sun came in.','A place to hang one thing at once. A line by the window, with pegs that belong to the room.',()=>`<path d="M92 130Q84 178 126 180T160 130Q126 142 92 130Z" fill="${MINT}" stroke="${INK}" stroke-width="2.5"/>${path('M94 130Q126 116 158 130',INK,2.5)}${[[104,112,-12],[122,106,4],[142,111,14]].map(([x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})">${box(-4,-22,8,38,'#c9a57e',INK,1.8,3)}${path('M-4 -4H4',i===1?RUST:INK,i===1?4:1.8)}</g>`).join('')}`],
    dear:['Small and dear','A photograph','Two children in a tin bath, in a yard. On the back it says “Saturday”. Ruth never told anyone who the other child was.','Washing used to be something people did together on a certain day. Try one shared hour a week, with coffee.',()=>`<g transform="rotate(-7 250 140)">${box(202,92,100,80,'#fff')}${box(210,100,84,58,'#e6dcc6',INK,1.5,1)}${path('M224 132H280L274 152H230Z',INK,2,'#b9bdcc')}${dot(242,124,9,'#c98d63')}${dot(262,123,9,'#f0c7a8')}${path('M234 121Q242 110 251 120M254 119Q262 109 271 119',INK,3)}</g>`],
    show:['To impress','A silk scarf','It is bright yellow and has never been worn. The price is still on it. It was meant for a party that somebody else went to.','People are proud of some clothes and afraid of ruining them. Give the delicate things a small machine, or a good sink and clear advice.',()=>`<path d="M356 96Q392 82 428 100Q414 126 432 150Q404 146 400 182Q386 160 350 172Q366 134 356 96Z" fill="${SAND}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>${path('M372 108Q394 118 412 108M372 134Q392 144 410 134',RUST,3)}${box(420,166,30,18,'#fff',INK,1.5,2)}${path('M408 158L422 168',INK,1.5)}`],
    room:['Room for more','An empty corner','Everything else is packed tightly. This corner was kept free on purpose, for something that Ruth was going to find when she got there.','Do not fill the room on the first day. Leave one wall and one power socket, and let the residents decide in a year.',()=>`<rect x="478" y="92" width="86" height="90" rx="6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="7 6"/>${text(521,146,'?',{size:34,fill:QUIET})}`]
  };
  demos['object-story']=root=>{
    const settings={thing:'everyday'};
    root.innerHTML=frame({title:'What did she pack, and why?',lead:'The brief: a better laundry room. The way in: a suitcase from the attic at Number 12.',
      controls:segments('thing','In the suitcase',Object.entries(things).map(([id,[name]])=>[id,name]),'everyday'),body:split,foot:'Ruth is invented, and so is everything she packed. Her story gives ideas, and is not research.'});
    bind(root,settings,()=>{
      const [,title,tale,clue]=things[settings.thing];
      const inside=Object.entries(things).map(([id,item],i)=>`<g opacity="${id===settings.thing?1:.42}">${id===settings.thing?`<rect x="${78+i*127}" y="78" width="112" height="116" rx="10" fill="#fff7e2"/>`:''}${item[4]()}</g>`).join('');
      show(root,picture(660,290,`An open suitcase. ${title}`,`<rect width="660" height="290" fill="#eef0f8"/><path d="M0 252H660V290H0Z" fill="#d9dced"/><path d="M52 64L78 18H574L600 64Z" fill="#8f5a34" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M84 60L100 28H552L568 60Z" fill="#e8c9a4"/>${path('M206 28L198 60M446 28L454 60','#8f5a34',9)}<rect x="46" y="64" width="560" height="190" rx="12" fill="#a96b3d" stroke="${INK}" stroke-width="3"/><rect x="62" y="74" width="528" height="126" rx="6" fill="#f0dfc6" stroke="${INK}" stroke-width="2"/>${inside}${path('M288 226Q288 244 304 244H348Q364 244 364 226',INK,6)}${box(118,206,28,34,SAND)}${box(506,206,28,34,SAND)}`),
        `<p class="eyebrow">${things[settings.thing][0]}</p><h3>${title}</h3><p>${tale}</p><p><strong>For the laundry room.</strong> ${clue}</p>`);
    });
  };

  /* 9. Graphic recording */
  const sheetLayers=[
    ['Words','Write the few words that carry the talk','Large letters, and a lot of space. This is already useful, and it is hard to see what belongs together.'],
    ['Frames','Put a frame around what belongs together','A cloud for the wish, boxes for the troubles, and a banner for the title. The page has an order now.'],
    ['Arrows','Connect what leads to what','The two troubles have the same cause. Nobody had said it aloud before there was a line to draw.'],
    ['People and things','Show who, and how it feels','A round head and a mouth are enough. Now you can see who carries the problem.'],
    ['Colour','One colour for what matters','Colour goes on last, and only on what people should remember tomorrow.']
  ];
  const cloud=(x,y,w,h)=>`M${x+w*.18} ${y+h}Q${x-6} ${y+h} ${x+4} ${y+h*.62}Q${x-4} ${y+h*.22} ${x+w*.22} ${y+h*.24}Q${x+w*.34} ${y-10} ${x+w*.56} ${y+h*.1}Q${x+w*.84} ${y-8} ${x+w*.88} ${y+h*.34}Q${x+w+10} ${y+h*.44} ${x+w-4} ${y+h*.74}Q${x+w-6} ${y+h} ${x+w*.8} ${y+h}Z`;
  const sheet=n=>{
    const c=n>4;
    return `<rect width="660" height="400" fill="#fff"/>${n>1?`<path d="M176 22H484L470 44L484 66H176L190 44Z" fill="${c?SAND:'#fff'}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`+box(26,232,176,96,'#fff',INK,3,10)+box(458,232,176,96,'#fff',INK,3,10)+box(238,150,184,74,c?'#ffe0c4':'#fff',INK,c?5:3,10)+path(cloud(228,288,204,92),INK,3,c?'#d5ecdf':'#fff'):''}
      ${n>2?path('M236 206Q176 206 146 226',INK,4,'none','marker-end="url(#arrow-sheet)"')+path('M424 206Q484 206 514 226',INK,4,'none','marker-end="url(#arrow-sheet)"')+path('M330 284V234',c?GREEN:INK,4,'none',`marker-end="url(#arrow-${c?'sheet-green':'sheet'})"`):''}
      ${n>3?`${at(48,222,.86,person('sam',{pose:'hold',mood:'tired'}))}${at(56,162,.62,basket())}${at(604,222,.86,flip(person('iris',{pose:'think',mood:'tired'})))}${box(486,120,56,68,'#fff',INK,2.5,2)}${path('M496 136H532M496 148H526M496 160H530M496 172H518',INK,2.5)}${path('M302 142Q306 114 330 114T358 142M330 114V104',INK,3)}${text(330,138,'?',{size:20})}${lamp(468,358,true,12)}`:''}
      ${text(330,52,'THE LAUNDRY ROOM',{size:25})}${lines(114,272,'Carrying the|basket in vain',{size:20})}${lines(546,272,'Angry notes|on the door',{size:20})}${lines(330,181,'Nobody knows|when it is free',{size:20})}${lines(330,337,'Show it by|the stairs!',{size:20})}`;
  };
  demos['graphic-recording']=root=>{
    const settings={layer:'0'};
    root.innerHTML=frame({title:'One sheet, five layers.',lead:'Twenty minutes of talk in the stairwell, drawn while it happened.',
      controls:segments('layer','Add',sheetLayers.map(([name],i)=>[i,`${i+1}. ${name}`]),0),body:split,foot:story});
    bind(root,settings,()=>{
      const n=Number(settings.layer)+1,[name,title,words]=sheetLayers[n-1];
      show(root,picture(660,400,`Meeting notes in ${n} of 5 layers: ${sheetLayers.slice(0,n).map(l=>l[0].toLowerCase()).join(', ')}`,`<defs>${head('sheet',INK)}${head('sheet-green',GREEN)}</defs>${sheet(n)}`),`<p class="eyebrow">${name}</p><h3>${title}</h3><p>${words}</p>`);
    });
  };

  /* 10. T-shaped skills: depth 0–5 in five fields, under each person's feet */
  const fields=[['People','listen, watch, ask'],['Drawing','show and explain'],['Building','wood, wires, tape'],['Numbers','count and calculate'],['Rules','contracts and law']];
  const crew=[['noor','Noor'],['iris','Iris'],['olav','Olav'],['sam','Sam']];
  const shapes={
    i:['Four specialists',[[5,0,0,0,0],[0,5,0,0,0],[0,0,5,0,0],[0,0,0,5,0]],'Deep, and alone','Each of them is excellent. Noor hands over a report, Iris hands over a drawing, and Olav builds something that Noor does not recognise.'],
    dash:['Four generalists',[[1,1,1,1,1],[1,1,1,1,1],[1,1,1,1,1],[1,1,1,1,1]],'Everybody agrees, quickly','They understand each other very well. When the sensor has to work through a stone wall, nobody knows how.'],
    t:['Four T-shapes',[[5,1,1,1,0],[1,5,1,0,1],[1,1,5,1,0],[1,0,1,5,1]],'Deep, and in contact','Olav builds, and Noor can ask good questions about it. They can finish each other’s sketches.'],
    pi:['With a Pi-shape',[[5,1,1,1,0],[1,5,1,0,1],[1,1,5,1,0],[1,1,1,5,5]],'Sam has learned a second field','A course about contracts gave the team its last deep field. In a small team, one person with two roles can close a gap.']
  };
  const skillFigure=(id,small)=>{
    const rows=shapes[id][1],left=i=>30+i*158;
    return rows.map((row,p)=>{
      const who=crew[p][0],color=[BLUE,'#6b8f82','#c98a1e',RUST][p];
      return at(left(p)+65,118,.72,person(who,{mood:id==='i'?'calm':'happy'}))+fields.map(([name],f)=>{const x=left(p)+f*26,d=row[f];return `<rect x="${x}" y="126" width="24" height="158" fill="#f0e6d6"/>`+(d?`<rect x="${x-1}" y="126" width="27" height="${d*31}" fill="${color}"/>`:'')+(small?'':`<text x="${x+16}" y="${274}" font-size="12" font-weight="600" fill="${d>=4?'#fff':'#6a5a3f'}" transform="rotate(-90 ${x+16} 274)">${name}</text>`);}).join('');
    }).join('')+path('M10 126H650',INK,3);
  };
  demos['t-shaped-skills']=root=>{
    const settings={shape:'i'};
    root.innerHTML=frame({title:'What is under the ground?',lead:'Each column is a field. The deeper it goes, the more that person knows about it.',
      controls:segments('shape','Team',Object.entries(shapes).map(([id,[name]])=>[id,name]),'i'),body:split,foot:story+' Skills are simplified to five fields.'});
    bind(root,settings,()=>{
      const [name,rows,title,words]=shapes[settings.shape];
      const deep=fields.filter((_,f)=>rows.some(r=>r[f]>=4)).map(f=>f[0]),gap=fields.filter((_,f)=>!rows.some(r=>r[f]>=4)).map(f=>f[0]);
      let pairs=0;for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(rows[a].some((v,f)=>v&&rows[b][f]))pairs++;
      show(root,picture(660,300,`${name}. ${title}`,`<rect width="660" height="300" fill="#e6eef6"/><path d="M0 126H660V300H0Z" fill="#dccbb0"/>${skillFigure(settings.shape)}`),
        `<h3>${title}</h3><p>${words}</p>${facts([['Deep fields',deep.length?`${deep.length} of 5`:'none'],['Missing',gap.length===5?'depth, in every field':gap.length?gap.join(', '):'nothing here'],['Can talk',pairs?`${pairs} of 6 pairs share a field`:'no pair shares a field']])}`);
    });
  };

  /* 11. Simulation filters over one sign */
  const views={
    own:['Without a filter','Nothing is changed.'],
    blur:['Blurred','A rough imitation of reduced sharpness.'],
    centre:['A spot in the middle','A rough imitation of losing the centre of the visual field, which can happen with macular degeneration.'],
    pale:['Weak contrast','A rough imitation of a cloudy lens and strong light.']
  };
  const signs={
    old:()=>box(170,44,320,232,'#f7f5ef',GREY,2)+text(330,82,'Laundry room',{size:19,fill:'#a3a8ba'})+times(1,()=>'')+lines(330,112,'Please note that machine 1 is at present|occupied, whereas machine 2 is available|for use by residents until 21:00.',{size:13,fill:'#9a9fb2',weight:500})+dot(230,214,15,'#c98d7f')+dot(330,214,15,'#9fb58e')+text(230,250,'1',{size:13,fill:'#a3a8ba'})+text(330,250,'2',{size:13,fill:'#a3a8ba'}),
    fresh:()=>box(170,30,320,260,'#fff',INK,5)+box(186,46,136,228,'#fff',INK,3)+box(338,46,136,228,GREEN,INK,3)+text(254,132,'1',{size:78})+text(406,132,'2',{size:78,fill:'#fff'})+path('M226 164L282 220M282 164L226 220',INK,11)+path('M376 194L398 216L438 168','#fff',12)+text(254,258,'in use',{size:26})+text(406,258,'free',{size:30,fill:'#fff'})
  };
  const filterBody=(view,sign,id)=>{
    const art=wall(660,340,306)+signs[sign]()+at(74,316,1.05,person('sam',{pose:'hold'}))+at(82,216,.84,basket())+at(562,212,1.05,machine());
    if(view==='blur')return `<defs><filter id="${id}" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="5"/></filter></defs><g filter="url(#${id})">${art}</g>`;
    if(view==='centre')return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#77747a"/><stop offset=".6" stop-color="#77747a" stop-opacity=".96"/><stop offset="1" stop-color="#77747a" stop-opacity="0"/></radialGradient></defs>${art}<ellipse cx="318" cy="160" rx="118" ry="104" fill="url(#${id})"/>`;
    if(view==='pale')return art+'<rect width="660" height="340" fill="#f3ead2" opacity=".74"/>';
    return art;
  };
  demos['impairment-simulation']=root=>{
    const settings={view:'own',sign:'old'};
    root.innerHTML=frame({title:'Which machine is free?',lead:'Put on the glasses and read the sign. Then hang up a better one.',
      controls:segments('view','Glasses',Object.entries(views).map(([id,[name]])=>[id,name]),'own')+segments('sign','Sign',[['old','The first one'],['fresh','The repaired one']],'old'),body:split,foot:'Rough imitations for testing a sign. Real vision differs from person to person, and these filters are not accurate.'});
    bind(root,settings,()=>{
      const {view,sign}=settings,old=sign==='old';
      const result={own:old?['You can read it. It takes a while','Small grey letters and a long sentence. The two dots differ only in colour.']:['One look is enough','Large numbers, a cross and a tick, and words that say the same.'],blur:old?['The text is gone','Two dots are left, and they no longer say anything.']:['The cross and the tick are still there','The words have become soft, and the numbers and shapes can still be told apart.'],centre:old?['The answer is in the hole','Whatever you look at disappears. In real life you would move your eyes, and many people learn to use the edge of their sight.']:['The edges still help','Most of the sign is covered, and yet one side is dark green and the other is white. A learned way of looking would find more.'],pale:old?['Grey on grey','The letters were weak already. Now they are nearly the same as the paper.']:['Paler, and still clear','Dark on light has something to lose. That is what strong contrast is for.']}[view];
      show(root,picture(660,340,`${views[view][0]}, ${old?'first':'repaired'} sign. ${result[0]}`,filterBody(view,sign,'glasses')),
        `<p class="eyebrow">${views[view][0]}</p><h3>${result[0]}</h3><p>${result[1]}</p>${facts([['The filter',views[view][1]],['It can’t tell you',view==='own'?'whether your neighbours can read it from where they stand.':'how somebody with this impairment finds a free machine today. Ask them.']])}`);
    });
  };

  /* Card sketches */
  const mini=(vb,body,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}">${body}</svg>`;
  const ringed=(x,y,topics)=>topics.map((t,i)=>{const n=topics.length,a=i/n*2*Math.PI,b=(i+1)/n*2*Math.PI;return n===1?dot(x,y,9,tables[t][3]):`<path d="M${x} ${y}L${x+9*Math.cos(a)} ${y+9*Math.sin(a)}A9 9 0 0 1 ${x+9*Math.cos(b)} ${y+9*Math.sin(b)}Z" fill="${tables[t][3]}"/>`;}).join('')+dot(x,y,9,'none',`stroke="${INK}" stroke-width="1.8"`);
  const curve=shower(4,.24).felt;
  Object.assign(sketches,{
    'service-blueprint':times(4,c=>box(40+c*66,8,54,32,c===1?'#ffe0c4':'#fff',INK,2,4)+box(40+c*66,56,54,22,SAND,INK,1.5,4)+(c===2?box(40+c*66,96,54,22,'none',GREY,1.8,4,'stroke-dasharray="4 4"'):box(40+c*66,96,54,22,c===1?'#f2b48a':PALE,INK,1.5,4)))+path('M24 48H310M24 87H310',INK,1.8,'none','stroke-dasharray="6 5"')+path('M133 94V80M133 55V42',RUST,4)+at(67,37,.18,person('sam',{pose:'up'}))+at(133,37,.18,person('sam',{pose:'hold'}))+at(199,37,.18,person('sam',{pose:'reach'}))+at(265,37,.18,person('sam')),
    'value-exchange-map':path('M104 58H226M226 72H104',GREY,3)+path('M88 82L148 108M242 82L182 108M96 46L150 26M234 46L180 26',GREY,3)+[[78,65,'#fff'],[252,65,'#ffe0c4'],[165,20,'#fff'],[165,112,SAND]].map(([x,y,f])=>dot(x,y,17,f,`stroke="${INK}" stroke-width="2.5"`)).join('')+[[165,58,RUST],[165,73,BLUE],[122,96,GREEN],[208,96,'#6b4a9e']].map(([x,y,c])=>dot(x,y,5.5,c)).join(''),
    'feedback-loops':`<rect x="24" y="60" width="282" height="14" fill="#cfe8dc"/>`+path(curve.map((v,i)=>`${i?'L':'M'}${24+i*1.175} ${Math.max(8,Math.min(122,67-(v-goal)*2.2)).toFixed(1)}`).join(''),RUST,5),
    backcasting:path('M36 116H100V98H164V80H228V62H294',INK,4)+at(266,61,.32,person('iris',{mood:'happy'}))+path('M238 44Q208 40 197 66M176 62Q144 58 133 84M112 80Q80 76 69 102',RUST,4,'none')+path('M190 54L196 67L209 60M126 72L132 85L145 78M62 90L68 103L81 96',RUST,4),
    'world-cafe':[[92,65],[238,65]].map(([x,y],t)=>dot(x,y,25,'#fff',`stroke="${tables[t][3]}" stroke-width="4"`)+[[0,-40,[t]],[42,0,[t,2]],[0,40,[t,3]],[-42,0,[t,1-t]]].map(([a,b,o])=>ringed(x+a,y+b,o)).join('')).join('')+path('M143 44Q165 28 187 44M181 34L188 45L175 46M187 86Q165 102 143 86M149 96L142 85L155 84',INK,2.5),
    'workshop-room':['board','islands','walls'].map((id,i)=>mini('0 0 600 400',plan(id,[8,12,12][i]),12+i*104,32,98,66)).join(''),
    'story-arc':path('M36 108C76 108 76 94 104 92S156 44 186 44S220 18 246 18S276 70 300 74',BLUE,5)+[[36,108],[104,92],[176,46],[246,18],[300,74]].map(([x,y],i)=>dot(x,y,i===3?11:8,i===3?RUST:'#fff',`stroke="${INK}" stroke-width="2.5"`)).join(''),
    'object-story':`<path d="M72 46L84 12H246L258 46Z" fill="#8f5a34" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><rect x="66" y="46" width="198" height="74" rx="7" fill="#a96b3d" stroke="${INK}" stroke-width="2.5"/><rect x="74" y="51" width="182" height="50" rx="3" fill="#f0dfc6"/>`+mini('76 80 500 112',things.everyday[4]()+things.dear[4]()+things.show[4]()+things.room[4](),76,55,178,42)+path('M150 108Q150 115 158 115H172Q180 115 180 108',INK,4),
    'graphic-recording':mini('0 0 660 400',`<defs>${head('sheet',INK)}${head('sheet-green',GREEN)}</defs>`+sheet(5),63,3,204,124),
    't-shaped-skills':[[60,BLUE],[165,'#6b8f82'],[270,RUST]].map(([x,c],i)=>at(x,56,.34,person(['noor','iris','sam'][i],{mood:'happy'}))+`<path d="M${x-46} 60H${x+46}V76H${i===2?x+34:x+11}${i===2?`V104H${x+14}V76H${x-8}V122H${x-28}V76`:`V122H${x-11}V76`}H${x-46}Z" fill="${c}"/>`).join('')+path('M8 59H322',INK,2.5),
    'impairment-simulation':mini('165 24 330 272',signs.fresh(),30,10,132,110)+`<defs><filter id="card-glasses" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="7"/></filter></defs>`+mini('165 24 330 272',`<g filter="url(#card-glasses)">${signs.fresh()}</g>`,172,10,132,110)
  });
})();
