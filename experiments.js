/* Card drawings, an editable test card for every experiment, and the experiment finder. */
window.DesignpediaExperimentDemos=(()=>{
  const {families,evidenceKinds,times,lensNames}=window.DesignpediaExperiments;
  const {articles}=window.Designpedia;
  const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const link=slug=>{const article=articles.find(a=>a.slug===slug);return `<a href="#/patterns/${slug}">${escape(article.title)}</a>`;};

  /* Drawing helpers: everything is original and built from a few shapes. */
  const lilac='#e4e4f6',green='#dcebdc',sand='#f0e3c4',ink='#4540ad',grey='#bac3d3',slate='#53617d';
  const box=(x,y,w,h,fill=lilac,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" ${extra}/>`;
  const paper=(x,y,w,h)=>box(x,y,w,h,'#fff',`stroke="${grey}"`);
  const dot=(x,y,r,fill=lilac,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const path=(d,stroke=slate,extra='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const shape=(d,fill)=>`<path d="${d}" fill="${fill}"/>`;
  const text=(x,y,label,size=10,fill=slate)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}">${label}</text>`;
  const lines=(x,y,...widths)=>widths.map((w,i)=>box(x,y+i*9,w,3,grey)).join('');
  const person=(x,y,fill=lilac)=>dot(x,y,10,fill)+shape(`M${x-17} ${y+34}Q${x-17} ${y+14} ${x} ${y+14}Q${x+17} ${y+14} ${x+17} ${y+34}Z`,fill);
  const bubble=(x,y,w,h,fill='#fff')=>shape(`M${x+14} ${y+h-2}L${x+8} ${y+h+10}L${x+28} ${y+h-2}Z`,fill)+box(x,y,w,h,fill);
  const browser=(x,y,w,h)=>paper(x,y,w,h)+box(x,y,w,11,lilac)+[7,14,21].map(o=>dot(x+o,y+5.5,2,'#fff')).join('');
  const arrow=(x,y)=>path(`M${x} ${y}h20m-6 -5l6 5l-6 5`,ink);
  const pointer=(x,y)=>`<path d="M${x} ${y}l4 17l4 -6l7 -1z" fill="${ink}" stroke="#fff"/>`;
  const tick=(x,y)=>path(`M${x} ${y}l5 5l9 -11`,ink);
  const bars=(x,base,heights,fill=lilac)=>heights.map((h,i)=>box(x+i*24,base-h,16,h,i===heights.length-1?ink:fill)).join('');
  const phone=(x,y)=>paper(x,y,54,98)+box(x+18,y+5,18,3,grey);

  const drawings={
    'customer-interviews':()=>person(85,70)+person(245,70,green)+bubble(112,18,86,36)+lines(122,28,62,44)+bubble(180,66,38,20,green),
    'expert-stakeholder-interviews':()=>box(80,82,170,14,sand)+[105,165,225].map((x,i)=>person(x,42,i===1?green:lilac)).join('')+paper(150,86,30,22),
    'partner-supplier-interviews':()=>box(38,38,96,54)+box(196,38,96,54,green)+text(60,69,'You need')+text(219,69,'They bid')+path('M138 55h52m-6 -5l6 5l-6 5M192 77h-52m6 -5l-6 5l6 5',ink),
    'day-in-the-life':()=>path('M35 88H295',grey)+[50,110,170,230,285].map((x,i)=>dot(x,88,6,i===2?ink:lilac)).join('')+[['08',42],['10',102],['12',162],['15',222],['18',277]].map(([l,x])=>text(x,112,l)).join('')+person(170,30,green)+lines(210,38,58,40)+lines(56,38,58,40),
    'discovery-survey':()=>paper(95,8,140,114)+text(107,29,'What happened?',11)+lines(107,42,112,98,64)+text(107,85,'And then?',11)+lines(107,98,108,72),
    'search-trend-analysis':()=>paper(38,14,254,24)+dot(53,25,5,'#fff',`stroke="${slate}" stroke-width="2"`)+path('M57 29l5 5')+text(72,30,'how to move a class',11)+path('M40 110L85 100L128 104L172 82L215 86L255 60L292 52',ink)+path('M40 118H292',grey),
    'web-traffic-analysis':()=>[[230,'#c9c7ec'],[170,'#d6d4f1'],[80,'#e4e4f6'],[62,green]].map(([w,f],i)=>box(165-w/2,14+i*27,w,22,f)).join('')+text(252,79,'− 90',11,ink),
    'discussion-forum-analysis':()=>[[40,12,190],[62,46,190],[62,80,190]].map(([x,y,w],i)=>paper(x,y,w,28)+dot(x+15,y+14,7,i===1?sand:lilac)+lines(x+30,y+9,120,84)).join('')+text(262,64,'“My fix…”',11,ink),
    'sales-force-feedback':()=>path('M40 100C90 100 90 40 140 40S190 92 225 78S262 34 292 34',ink)+dot(207,85,9,sand)+text(178,113,'Almost lost')+text(262,24,'Sold'),
    'customer-support-analysis':()=>[0,1,2,3].map(i=>paper(42+i*7,16+i*8,88,42)).join('')+lines(76,54,50,36)+arrow(172,66)+box(212,20,72,22)+box(212,54,72,22,green)+box(212,88,72,22,sand),
    'online-ad':()=>browser(50,10,230,110)+lines(64,34,88,74,82,60)+box(180,32,86,74,sand)+text(190,52,'Two taps.',11)+box(190,78,48,16,ink)+text(199,90,'See how',9,'#fff')+pointer(232,88),
    'link-tracking':()=>[[30,'Email'],[62,'Poster'],[94,'Advert']].map(([y,l],i)=>box(34,y-14,74,24,[lilac,green,sand][i])+text(48,y+2,l)+path(`M112 ${y-2}C160 ${y-2} 170 62 216 62`,[ink,slate,grey][i])).join('')+browser(220,34,76,58),
    'feature-stub':()=>browser(40,8,250,114)+box(56,34,66,20)+box(56,62,96,24,ink)+text(68,78,'Waiting list',10,'#fff')+pointer(140,76)+paper(176,44,98,58)+text(187,63,'Not ready yet')+lines(187,74,70)+text(187,95,'Learn more',9,ink),
    '404-test':()=>browser(60,10,210,110)+text(120,82,'404',46,grey)+text(196,104,'+1',14,ink),
    'email-campaign-test':()=>[45,130,215].map((x,i)=>box(x,40,68,46,[lilac,green,sand][i])+path(`M${x+4} 45l30 22l30 -22`,'#fff')+text(x+17,106,'Day '+[1,4,9][i])).join('')+path('M116 62h10M201 62h10',grey),
    'social-media-campaign':()=>[0,1,2,3,4].map(c=>[0,1,2].map(r=>box(62+c*42,14+r*36,34,28,[0,4,6,9,13].includes(r*5+c)?ink:lilac)).join('')).join(''),
    'referral-program':()=>path('M62 65L150 32M62 65L150 98M166 32L252 20M166 32L252 52M166 98L252 98',grey)+dot(60,65,18,ink)+dot(158,32,13,green)+dot(158,98,13,green)+dot(260,20,9)+dot(260,52,9)+dot(260,98,9),
    '3d-print-prototype':()=>path('M90 18H240M165 18V44',slate)+shape('M157 42h16l-8 12z',ink)+[0,1,2,3,4,5].map(i=>box(128+i*2,100-i*8,74-i*4,6,i%2?lilac:'#c9c7ec')).join('')+box(98,108,134,6,grey),
    'paper-prototype':()=>[[52,14,-5],[134,18,3],[218,12,-2]].map(([x,y,a])=>`<g transform="rotate(${a} ${x+30} ${y+50})">`+paper(x,y,62,98)+path(`M${x+9} ${y+18}h42M${x+9} ${y+32}h30`,grey)+path(`M${x+9} ${y+46}h42v20h-42z`)+'</g>').join('')+path('M250 108l22 -14'),
    'storyboard-test':()=>[34,126,218].map((x,i)=>paper(x,16,80,70)+person(x+[22,40,58][i],38,[lilac,sand,green][i])+lines(x,98,68,46)).join(''),
    'data-sheet':()=>paper(104,6,122,118)+box(114,16,62,9,ink)+box(184,16,32,32,lilac)+lines(114,33,54,42)+[60,76,92,108].map(y=>path(`M114 ${y}h102`,'#e2e5ef')+box(114,y-9,36,3,grey)+box(182,y-9,30,3,slate)).join(''),
    'brochure-test':()=>shape('M70 22L128 12V108L70 118Z',lilac)+shape('M128 12L190 22V118L128 108Z','#fff')+shape('M190 22L248 12V108L190 118Z',green)+box(80,34,36,8,ink)+lines(138,44,40,34,38)+text(200,72,'Call us',11),
    'explainer-video':()=>box(65,12,200,96,'#343757')+dot(165,58,20,'#fff')+shape('M159 47v22l18 -11z',ink)+box(65,113,200,4,grey)+box(65,113,76,4,ink),
    'boomerang-test':()=>browser(178,26,112,80)+text(203,71,'Their app',11)+person(66,50)+path('M96 42C130 8 160 20 172 40m-9 -2l9 2l1 -9M172 96C150 122 118 116 98 92m1 10l-1 -10l10 2',ink),
    'pretend-to-own':()=>box(118,8,94,114,'#cda878')+path('M124 30q40 -8 82 2M124 98q40 8 82 -2','#b48f5f')+paper(128,20,74,78)+box(136,28,58,8,lilac)+[0,1,2,3,4,5].map(i=>box(136+(i%3)*20,44+Math.floor(i/3)*20,15,15,sand)).join('')+path('M228 104L262 30','#b48f5f','stroke-width="5"'),
    'product-box':()=>shape('M105 34L190 20V112L105 122Z',lilac)+shape('M190 20L236 36V116L190 112Z','#c9c7ec')+shape('M105 34L150 22L190 20L150 32Z','#d6d4f1')+text(118,66,'NO MORE',12,ink)+text(118,82,'CALLS!',12,ink)+shape('M206 58l5 10l11 1l-8 8l2 11l-10 -5l-10 5l2 -11l-8 -8l11 -1z',sand),
    'speed-boat':()=>path('M20 48Q35 42 50 48T80 48T110 48T140 48T170 48T200 48T230 48T260 48T290 48T315 48','#a9c4dc')+shape('M105 32H232L212 54H124Z',ink)+shape('M150 14h40l8 18h-56z',lilac)+[[128,82],[168,112],[206,94]].map(([x,y])=>path(`M${x} 54V${y}M${x-8} ${y-7}q8 11 16 0`)).join(''),
    'card-sorting':()=>[['Do',48],['Avoid',136],['Hope',224]].map(([l,x],i)=>text(x,20,l,11)+[0,1,2].slice(0,3-(i===1?1:0)).map(r=>box(x,30+r*28,58,22,[lilac,sand,green][i])+lines(x+8,40+r*28,36)).join('')).join(''),
    'buy-a-feature':()=>[[42,'12'],[132,'30'],[222,'55']].map(([x,p],i)=>paper(x,12,66,60)+box(x+10,22,46,20,[lilac,green,sand][i])+text(x+26,62,p,12)).join('')+[60,74,88,150,164,240].map(x=>dot(x,98,9,'#e1c770','stroke="#b89a3c"')).join(''),
    'clickable-prototype':()=>phone(70,14)+phone(206,14)+box(80,58,34,16,ink)+pointer(104,68)+path('M118 66C150 66 160 44 198 44m-8 -5l8 5l-7 6',ink)+box(216,32,34,30,green)+lines(216,72,34,22)+lines(80,30,34,24),
    'single-feature-mvp':()=>[0,1,2,3,4,5,6,7].map(i=>box(70+(i%4)*50,18+Math.floor(i/4)*50,40,40,i===5?ink:'#fff',i===5?'':`stroke="${grey}" stroke-dasharray="4 4"`)).join('')+path('M132 88l6 6l12 -14','#fff'),
    'mash-up':()=>box(48,38,62,52)+box(134,38,62,52,green)+box(220,38,62,52,sand)+text(65,68,'Form')+text(143,68,'Calendar')+text(236,68,'Text')+dot(122,64,9,ink)+dot(208,64,9,ink)+path('M118 64h8M122 60v8M204 64h8M208 60v8','#fff'),
    'concierge-test':()=>person(90,38,green)+person(240,38)+box(130,78,70,6,slate)+shape('M140 78a25 25 0 0 1 50 0z',sand)+dot(165,50,3,slate)+text(66,104,'You (visible)')+text(220,104,'Customer'),
    'life-sized-prototype':()=>paper(60,16,130,96)+path('M60 64H128V112M128 64V44')+box(70,26,44,26,lilac)+box(140,82,40,20,green)+person(236,54,sand)+path('M276 44V88m-4 -4l4 4l4 -4m-8 -36l4 -4l4 4',grey)+text(284,70,'1:1',11),
    'simple-landing-page':()=>browser(75,6,180,118)+box(105,26,120,9,ink)+box(120,41,90,4,grey)+box(105,54,82,16,'#fff',`stroke="${grey}"`)+box(191,54,34,16,ink)+[88,140,192].map((x,i)=>box(x,84,50,28,[sand,lilac,green][i])).join(''),
    'crowdfunding-test':()=>[...Array(21)].map((_,i)=>dot(48+(i%7)*40,24+Math.floor(i/7)*24,7,i<15?'#e1c770':lilac)).join('')+box(42,100,246,10,lilac)+box(42,100,176,10,ink)+text(42,124,'71% of the target'),
    'split-test':()=>browser(48,30,88,66)+browser(194,30,88,66)+box(60,52,42,10,ink)+lines(60,72,60,44)+lines(206,52,60,44)+box(206,78,42,10,ink)+text(88,115,'A',13)+text(234,115,'B',13)+path('M165 8V24M165 24L128 26M165 24L202 26',grey),
    'presale':()=>paper(90,12,150,88)+text(104,36,'Order confirmed',12)+lines(104,48,96,70)+tick(210,34)+text(104,88,'Ships in March',10,ink)+path('M90 106h150',grey,'stroke-dasharray="4 5"')+text(104,122,'Charged when it ships',9),
    'validation-survey':()=>text(48,28,'If this disappeared, I would be…',12)+[['Very',46,ink],['Somewhat',134,'#c9c7ec'],['Not at all',222,lilac]].map(([l,x,f],i)=>box(x,44,68,28,f)+text(x+[22,10,10][i],62,l,10,i?slate:'#fff')).join('')+box(46,92,244,10,lilac)+box(46,92,104,10,ink)+path('M144 86v22',slate)+text(152,122,'40%'),
    'wizard-of-oz':()=>browser(38,24,104,80)+lines(50,48,72,54)+box(50,72,48,14,green)+[0,1,2,3].map(i=>shape(`M${168+i*12} 8q7 55 0 112h12q7 -55 0 -112z`,i%2?'#7d78c9':ink)).join('')+person(258,48,sand)+path('M238 92h40',grey),
    'mock-sale':()=>[['€0',44],['€5',132],['€20',220]].map(([p,x],i)=>paper(x,14,68,78)+text(x+[24,24,20][i],44,p,18,i===1?ink:slate)+box(x+10,64,48,14,i===1?ink:lilac)).join('')+pointer(182,74)+text(112,116,'Not available yet'),
    'letter-of-intent':()=>paper(100,6,130,118)+text(112,27,'We expect to order',11)+text(112,52,'20',22,ink)+lines(146,42,70,52)+lines(112,66,104,88)+path('M114 106q8 -16 14 -2t12 -4t12 2t16 -4',ink)+path('M112 112h70',grey),
    'pop-up-store':()=>box(82,46,166,68,'#fff',`stroke="${grey}"`)+[0,1,2,3,4,5].map(i=>shape(`M${76+i*30} 22h30v24a15 9 0 0 1 -30 0z`,i%2?'#fff':ink)).join('')+path('M76 22H256',slate)+box(96,68,80,28,lilac)+box(196,64,36,50,sand)+text(104,86,'Today only',11),
    'technical-spike':()=>path('M36 96H128L165 14L202 96H294',ink)+text(44,86,'01 10',11,grey)+text(238,86,'10 11',11,grey)+path('M36 108H294',grey)+text(134,124,'3 days, then stop'),
    'choosing-an-experiment':()=>[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>box(48+(i%4)*36,14+Math.floor(i/4)*34,28,26,[2,5,8].includes(i)?ink:lilac)).join('')+dot(250,50,24,'#fff',`stroke="${slate}" stroke-width="4"`)+path('M268 68l20 22',slate,'stroke-width="5"')+tick(243,51),
    'experiment-sequences':()=>path('M48 100L118 78L188 52L258 24',grey)+[[48,100,9],[118,78,13],[188,52,17],[262,26,21]].map(([x,y,r],i)=>dot(x,y,r,[lilac,'#c9c7ec','#8f8bd3',ink][i])).join('')+text(202,112,'Evidence grows',11),
    'experiment-loop':()=>`<ellipse cx="102" cy="65" rx="66" ry="46" fill="none" stroke="${grey}" stroke-width="3"/><ellipse cx="230" cy="65" rx="62" ry="46" fill="none" stroke="${ink}" stroke-width="3"/>`+text(79,70,'Shape',14)+text(214,70,'Test',14,ink)+dot(167,65,7,sand),
    'test-and-learning-cards':()=>paper(48,10,104,110)+paper(178,10,104,110)+box(48,10,104,20,lilac)+box(178,10,104,20,green)+text(58,24,'Before')+text(188,24,'After')+[42,60,78,96].map(y=>lines(58,y,30)+lines(94,y,46)).join('')+[42,68,94].map(y=>lines(188,y,82,60)).join(''),
    'weighing-evidence':()=>path('M165 18V108M130 110H200M95 52L235 30',slate)+shape('M66 82a29 18 0 0 0 58 0z',lilac)+shape('M206 60a29 18 0 0 0 58 0z',green)+path('M95 52L66 82H124ZM235 30L206 60H264Z',grey)+bubble(82,64,24,13,'#fff')+dot(235,56,8,'#e1c770'),
    'persevere-pivot-kill':()=>path('M40 65H140',slate)+path('M140 65H280m-8 -6l8 6l-8 6',ink)+path('M140 65C180 65 180 24 262 24m-7 -6l7 6l-7 6')+path('M140 65C168 65 172 100 196 100M200 90v20',grey)+dot(140,65,8,sand)+text(210,104,'Stop')+text(218,56,'Continue',10,ink)+text(268,28,'Change'),
    'experiment-rhythm':()=>[0,1,2,3].map(w=>[0,1,2,3,4].map(d=>box(46+w*62+d*11,34,8,d===4||d===0?52:26,d===0?ink:d===4?green:lilac)).join('')).join('')+text(46,24,'Four weeks')+path('M46 100H288',grey)+dot(284,100,8,sand)+text(214,122,'Monthly review'),
    'experiment-board':()=>['Backlog','Setup','Run','Learn'].map((l,i)=>box(36+i*66,10,60,110,'#fff',`stroke="${grey}"`)+text(44+i*66,26,l)).join('')+[36,58,80].map(y=>box(42,y,48,17,lilac)).join('')+box(174,36,48,17,sand)+box(240,36,48,17,green),
    'experiment-guidelines':()=>paper(70,8,120,114)+[28,50,72,94].map(y=>tick(82,y)+lines(106,y-3,66)).join('')+box(222,38,40,58,lilac)+box(230,44,24,24,ink)+text(231,86,'OFF',11),
    'experiment-pitfalls':()=>path('M30 48H100V104H142V48H196V88H232V48H300',slate)+path('M48 34q14 -16 28 0M108 30q26 -26 44 2',ink,'stroke-dasharray="3 5"')+dot(48,38,7,ink)+dot(122,95,5,sand),
    'business-model-canvas':()=>[[36,10,50,70],[88,10,50,34],[88,46,50,34],[140,10,50,70,ink],[192,10,50,34],[192,46,50,34],[244,10,50,70],[36,84,128,34],[166,84,128,34]].map(([x,y,w,h,f],i)=>box(x,y,w,h,f||(i>6?sand:i>3?green:lilac))).join(''),
    'value-proposition-canvas':()=>box(42,16,98,98,lilac)+path('M42 16L91 65L42 114M91 65H140','#fff')+dot(240,65,50,green)+path('M240 65H290M240 65L205 30M240 65L205 100','#fff')+path('M148 65h34m-6 -5l6 5l-6 5M182 65h-34m6 -5l-6 5l6 5',ink),
    'team-alignment-map':()=>[0,1,2,3].map(i=>box(48+i*60,22,54,66,[lilac,green,sand,'#f0d8d8'][i])+lines(56+i*60,34,36,26)).join('')+path('M50 12H284m-7 -5l7 5l-7 5',ink)+path('M284 104H50m7 -5l-7 5l7 5'),
    'affinity-sorting':()=>[[52,20,sand],[80,34,sand],[58,50,sand],[150,24,green],[176,44,green],[252,18,lilac],[244,46,lilac],[274,40,lilac],[156,92,'#fff']].map(([x,y,f])=>box(x,y,24,22,f,f==='#fff'?`stroke="${grey}"`:'')).join('')+lines(56,88,48)+lines(248,88,48),
    'staged-funding':()=>[...Array(6)].map((_,i)=>dot(52+(i%2)*22,28+Math.floor(i/2)*28,8)).join('')+arrow(104,56)+dot(156,38,13,'#c9c7ec')+dot(156,76,13,'#c9c7ec')+arrow(184,56)+dot(250,56,32,ink)+text(46,120,'Seed')+text(138,120,'Launch')+text(232,120,'Growth')
  };
  const preview=article=>`<svg class="technique-preview" viewBox="0 0 330 130" aria-hidden="true">${drawings[article.slug]()}</svg>`;

  function groups(list){
    const result=[['Start here',list.filter(a=>a.kind!=='experiment')]];
    Object.entries(families).forEach(([name,{stage}])=>result.push([`${name} · ${stage}`,list.filter(a=>a.family===name)]));
    return result.filter(([,items])=>items.length);
  }

  const frame=(title,intro,body,reset,note)=>`<div class="demo experiment-demo"><header class="demo-header"><div><h2>${title}</h2><p>${intro}</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body">${body}</div><footer class="demo-bottom"><span>${note}</span><button type="button" class="text-button" data-experiment-reset>${reset}</button></footer></div>`;

  const fields=[['We believe that','belief'],['To test it, we will','test'],['We will measure','measure'],['It is supported if','threshold']];
  const outcomes={
    supported:['Supported','The result met the threshold you wrote down.','Look for a stronger test of the same belief, or move to the next risky one.'],
    unclear:['Unclear','The result is mixed, or too small to read.','Check who took part and what you measured. Then repeat the test or choose a different one.'],
    challenged:['Challenged','The result fell short of the threshold.','Ask why before you change anything. Then revise the idea, change direction, or stop.']
  };
  function testCard(root,{article,announce}){
    root.innerHTML=frame('Plan this experiment.','A worked test card. Replace the text with your own.',`
      <dl class="experiment-profile"><div><dt>Stage</dt><dd>${article.stage}</dd></div><div><dt>Question</dt><dd>${[...article.lenses].map(l=>lensNames[l]).join(', ')}</dd></div><div><dt>Typical time</dt><dd>${times[article.time]}</dd></div><div><dt>Evidence</dt><dd>${evidenceKinds[article.evidence][0]}</dd></div></dl>
      <div class="experiment-card">${fields.map(([label,id])=>`<label for="card-${id}">${label}<textarea id="card-${id}" rows="3" maxlength="600"></textarea></label>`).join('')}</div>
      <div class="experiment-actions"><button type="button" class="demo-action" data-card-copy>Copy as text</button><button type="button" class="demo-action" data-card-clear>Start with an empty card</button></div>
      <fieldset class="experiment-outcome"><legend>Imagine the result</legend><div class="heatmap-segments">${Object.entries(outcomes).map(([id,[label]])=>`<button type="button" data-outcome="${id}" aria-pressed="false">${label}</button>`).join('')}</div></fieldset>
      <div class="method-result" data-outcome-text aria-live="polite"></div>`,'Reset example','Invented example, not a real result. Your text stays in this page and is cleared when you leave.');
    const inputs=fields.map(([,id])=>root.querySelector('#card-'+id));
    const fill=values=>inputs.forEach((input,i)=>{input.value=values[i];});
    function choose(id){
      root.querySelectorAll('[data-outcome]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.outcome===id)));
      const suggestions=id==='supported'?article.after:id==='challenged'?['persevere-pivot-kill',...article.before]:['weighing-evidence','choosing-an-experiment'];
      root.querySelector('[data-outcome-text]').innerHTML=id?`<strong>${outcomes[id][1]}</strong> ${outcomes[id][2]} <span class="experiment-next">See: ${suggestions.map(link).join(', ')}.</span>`:'Choose a result to see a reasonable next step.';
    }
    function reset(){fill(article.card);choose(null);}
    root.querySelectorAll('[data-outcome]').forEach(button=>button.addEventListener('click',()=>choose(button.dataset.outcome)));
    root.querySelector('[data-card-clear]').addEventListener('click',()=>{fill(['','','','']);inputs[0].focus();announce('Test card cleared.');});
    root.querySelector('[data-card-copy]').addEventListener('click',async()=>{
      const value=[`Test card: ${article.title}`,...fields.map(([label],i)=>`${label}: ${inputs[i].value.trim()||'…'}`)].join('\n');
      try{await navigator.clipboard.writeText(value);announce('Test card copied.');root.querySelector('[data-card-copy]').textContent='Copied';setTimeout(()=>{const button=root.querySelector('[data-card-copy]');if(button)button.textContent='Copy as text';},1800);}
      catch{announce('This browser blocked copying. Select the text in the card instead.');root.querySelector('[data-card-copy]').textContent='Copying was blocked';}
    });
    root.querySelector('[data-experiment-reset]').addEventListener('click',()=>{reset();announce('Example restored.');});
    reset();
  }

  function finder(root,{announce}){
    const experiments=articles.filter(a=>a.kind==='experiment');
    const filters=[
      ['lens','What are you unsure about?',[['','Anything'],['D','Do people want it?'],['F','Can we do it?'],['V','Can it sustain itself?']]],
      ['time','How long do you have?',[['3','Months'],['2','Weeks'],['1','Days']]],
      ['evidence','What do you need to see?',[['','Any evidence'],...Object.entries(evidenceKinds).map(([id,[label]])=>[id,label])]]
    ];
    root.innerHTML=frame('Find an experiment.',`Narrow ${experiments.length} experiments with three questions.`,`<div class="experiment-filters">${filters.map(([id,label,options])=>`<label for="filter-${id}">${label}<select id="filter-${id}">${options.map(([value,name])=>`<option value="${value}">${name}</option>`).join('')}</select></label>`).join('')}</div><p class="experiment-count" aria-live="polite"></p><div class="experiment-results"></div>`,'Clear filters','Groups follow the book. Time bands and kinds of evidence are simplified by Designpedia.');
    const [lens,time,evidence]=filters.map(([id])=>root.querySelector('#filter-'+id));
    function update(){
      const matches=experiments.filter(a=>(!lens.value||a.lenses.includes(lens.value))&&a.time<=Number(time.value)&&(!evidence.value||a.evidence===evidence.value));
      root.querySelector('.experiment-count').textContent=matches.length?`${matches.length} of ${experiments.length} experiments`:'No experiment fits all three answers. Allow more time or accept another kind of evidence.';
      root.querySelector('.experiment-results').innerHTML=['Discovery','Validation'].map(stage=>{
        const items=matches.filter(a=>a.stage===stage);
        return items.length?`<section aria-label="${stage}"><h3>${stage==='Discovery'?'Discovery: is the direction right?':'Validation: is the evidence strong?'}</h3><ul>${items.map(a=>`<li>${link(a.slug)}<span>${times[a.time]} · ${evidenceKinds[a.evidence][0]}</span></li>`).join('')}</ul></section>`:'';
      }).join('');
    }
    [lens,time,evidence].forEach(select=>select.addEventListener('change',update));
    root.querySelector('[data-experiment-reset]').addEventListener('click',()=>{lens.value='';time.value='3';evidence.value='';update();announce('Filters cleared.');});
    update();
  }

  function mount(root,options){
    if(options.article.kind==='experiment')testCard(root,options);
    else if(options.article.kind==='experiment-picker')finder(root,options);
    else window.DesignpediaMethods.mount(root,options);
  }
  return {preview,groups,mount,drawn:Object.keys(drawings)};
})();
