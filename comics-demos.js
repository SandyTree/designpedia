/* Demonstrations for comics-content.js. Every scene is an original drawing; nothing is copied from the book. */
(() => {
  const {demos,sketches,frame,segments,bind}=window.DesignpediaPatternDemos;
  const INK='#232638',BLUE='#3438a7',RUST='#b9520b',SAND='#ffd98a',PALE='#dfe3fa',HAND="font-family=\"'Comic Neue','Comic Sans MS','Chalkboard SE',cursive,sans-serif\"";
  const reading='<p class="pattern-reading" data-reading aria-live="polite"></p>';
  const say=(root,name,text)=>{root.querySelector('[data-reading]').innerHTML=`<strong>${name}.</strong> ${text}`;};
  const picture=(w,h,label,body,cls='')=>`<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const names=options=>Object.entries(options).map(([id,[name]])=>[id,name]);
  /* A repeatable pseudo-random number, so that textures look the same on every visit. */
  const noise=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x);};
  const border=(w,h,width=3)=>`<rect x="${width/2}" y="${width/2}" width="${w-width}" height="${h-width}" fill="none" stroke="${INK}" stroke-width="${width}"/>`;
  const times=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('');

  /* 1. Simplifying */
  const headPath='M50 78L45 24Q46 15 55 20L84 44Q100 40 116 44L145 20Q154 15 155 24L150 78Q158 122 130 144Q100 160 70 144Q42 122 50 78Z';
  const catLevels=[
    `<defs><clipPath id="cat-clip"><path d="${headPath}"/></clipPath><radialGradient id="cat-fur" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#d9a066"/><stop offset=".65" stop-color="#ad6d38"/><stop offset="1" stop-color="#5e3517"/></radialGradient><radialGradient id="cat-eye"><stop offset="0" stop-color="#e7ef9a"/><stop offset="1" stop-color="#7f9a3a"/></radialGradient></defs><path d="${headPath}" fill="url(#cat-fur)"/><g clip-path="url(#cat-clip)" fill="none" stroke-linecap="round">${times(420,i=>{const a=noise(i)*6.283,r=Math.sqrt(noise(i+500))*66,x=100+Math.cos(a)*r,y=90+Math.sin(a)*r*1.05,l=5+noise(i+900)*7,dx=(x-100)/66*l,dy=(y-84)/66*l;return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${dx.toFixed(1)} ${dy.toFixed(1)}" stroke="${['#f0c595','#7a4720','#4a2a12','#c98b52'][i%4]}" stroke-width="${(.6+noise(i+77)).toFixed(1)}" opacity=".75"/>`;})}<g stroke="#4a2a12" stroke-width="5" opacity=".7"><path d="M100 44V66M88 46L91 64M112 46L109 64M50 100L66 104M50 114L66 114M150 100L134 104M150 114L134 114"/></g><path d="M56 30L62 66L82 48ZM144 30L138 66L118 48Z" fill="#c98a7a" opacity=".8"/><ellipse cx="100" cy="122" rx="25" ry="18" fill="#f4e3cb" opacity=".85"/></g><g><ellipse cx="78" cy="90" rx="13" ry="10.5" fill="url(#cat-eye)" stroke="#2b180b" stroke-width="2.5"/><ellipse cx="122" cy="90" rx="13" ry="10.5" fill="url(#cat-eye)" stroke="#2b180b" stroke-width="2.5"/><ellipse cx="78" cy="90" rx="3.2" ry="9"/><ellipse cx="122" cy="90" rx="3.2" ry="9"/><g fill="#fff"><circle cx="82" cy="86" r="2.4"/><circle cx="126" cy="86" r="2.4"/></g></g><path d="M93 108H107L100 116Z" fill="#a85a55"/><path d="M100 116V122Q92 130 85 125M100 122Q108 130 115 125" fill="none" stroke="#3b2010" stroke-width="2"/><g stroke="#fff" stroke-width="1.2" fill="none"><path d="M76 118Q48 112 26 116M76 123Q50 124 28 132M124 118Q152 112 174 116M124 123Q150 124 172 132"/></g>`,
    `<path d="${headPath}" fill="#fff" stroke="${INK}" stroke-width="3"/><g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M100 44V62M89 46L91 60M111 46L109 60M52 104L64 106M53 116L65 115M148 104L136 106M147 116L135 115M58 32L63 60L78 48M142 32L137 60L122 48"/><path d="M130 142Q148 126 147 100M124 144Q142 130 143 108" opacity=".7"/><path d="M76 118Q48 112 28 116M76 123Q50 124 30 132M124 118Q152 112 172 116M124 123Q150 124 170 132" stroke-width="1.4"/><path d="M100 116V122Q92 130 85 125M100 122Q108 130 115 125"/></g><g fill="#fff" stroke="${INK}" stroke-width="2.5"><ellipse cx="78" cy="90" rx="12" ry="9.5"/><ellipse cx="122" cy="90" rx="12" ry="9.5"/></g><ellipse cx="78" cy="90" rx="3" ry="8"/><ellipse cx="122" cy="90" rx="3" ry="8"/><path d="M93 108H107L100 116Z"/>`,
    `<path d="${headPath}" fill="#f3a45c" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><g fill="${INK}"><ellipse cx="78" cy="92" rx="6" ry="8.5"/><ellipse cx="122" cy="92" rx="6" ry="8.5"/><path d="M93 108H107L100 115Z"/></g><path d="M100 115V121Q92 129 85 124M100 121Q108 129 115 124M70 116L40 112M70 122L42 126M130 116L160 112M130 122L158 126" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    `<path d="M52 98L54 34L86 56H114L146 34L148 98Q148 142 100 142T52 98Z" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><g fill="${INK}"><circle cx="82" cy="94" r="6"/><circle cx="118" cy="94" r="6"/></g>`,
    `<text x="100" y="112" text-anchor="middle" font-size="64" font-weight="800" fill="${INK}" letter-spacing="1">CAT</text>`,
    `<g text-anchor="middle" font-size="18" fill="${INK}" font-style="italic" font-family="Georgia,serif"><text x="100" y="72">Something warm</text><text x="100" y="98">that owns the chair</text><text x="100" y="124">you wanted.</text></g>`
  ];
  const levelNames=[['Rendered','One particular cat: this fur, this light, this moment.'],['Drawn','Shadow has become a few lines. It could still be one animal you know.'],['Cartoon','Fur is gone. Ears, eyes, and whiskers are left, and they are louder than before.'],['Icon','Two ears and two dots. It now stands for nearly every cat.'],['Word','No resemblance at all. The meaning survives, but only for people who read the language.'],['Phrase','Still further from a picture. You have to imagine the cat, and the words choose which side of it you see.']];
  demos['iconic-abstraction']=root=>{
    const settings={level:'0',compare:'off'};
    root.innerHTML=frame({title:'How much cat do you need?',lead:'Move from left to right and stop when the drawing would no longer do its job.',
      controls:segments('level','Level of detail',levelNames.map(([name],i)=>[i,name]),0)+segments('compare','At small size',[['off','One large'],['on','Large and 32 px']],'off'),
      body:`<div class="cat-stage"></div>${reading}`,foot:'Original drawings, based on the simplifying scale in Understanding Comics.'});
    bind(root,settings,()=>{
      const i=Number(settings.level),art=label=>picture(200,170,label,catLevels[i]);
      root.querySelector('.cat-stage').innerHTML=`<div>${art('A cat, level '+(i+1)+' of 6: '+levelNames[i][0].toLowerCase())}</div>${settings.compare==='on'?`<div class="cat-small"><svg viewBox="20 5 160 160" aria-hidden="true">${catLevels[i].replaceAll('cat-','small-cat-')}</svg><span>32 px</span></div>`:''}`;
      say(root,levelNames[i][0],levelNames[i][1]+(settings.compare==='on'?' '+['At 32 px the fur turns to mud.','At 32 px the thin lines start to touch.','At 32 px it still reads.','At 32 px nothing is lost.','At 32 px the word is hard to read.','At 32 px it is no longer text.'][i]:''));
    });
  };

  /* 2. Style triangle: corners are resemblance (30,250), meaning (330,250), and shape (180,20). */
  const spots={
    real:['Realistic','It looks like its subject. You see a cat before you think of a drawing.',[62,232],catLevels[0]],
    cartoon:['Cartoon','Halfway along the bottom edge: still a picture, already close to an idea.',[178,232],catLevels[2]],
    word:['Word','The far end of the bottom edge. All meaning, no resemblance.',[296,232],catLevels[4]],
    cubist:['Half abstract','The cat is still there, but the angles and colours compete with it for attention.',[136,132],`<path d="M40 150L52 28L98 60Z" fill="#9a9de0"/><path d="M98 60L150 22L160 120L112 150Z" fill="${RUST}"/><path d="M52 92L98 60L112 150L70 146Z" fill="${SAND}"/><path d="M98 60L134 88L112 150Z" fill="${BLUE}"/><circle cx="76" cy="98" r="9" fill="${INK}"/><path d="M118 88H146L132 104Z" fill="#fff"/><path d="M20 118L70 112M22 132L70 124M176 106L130 116" stroke="${INK}" stroke-width="3"/>`],
    letter:['Drawn word','A word that has started to behave like a picture. It purrs before it is read.',[262,164],`<g fill="none" stroke="${RUST}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M66 74Q44 56 32 86T64 116"/><path d="M84 118L100 60L118 118M91 98H111"/><path d="M130 66L172 58M151 62Q148 96 160 116Q174 134 186 112"/></g><path d="M86 62L88 42L100 54L112 42L114 62" fill="${RUST}"/>`],
    shape:['Pure shape','No cat, and no message. Colour, edge, and balance are the subject.',[180,52],`<rect x="34" y="30" width="62" height="86" fill="${BLUE}"/><circle cx="128" cy="100" r="40" fill="${SAND}"/><path d="M92 146L150 20L172 58Z" fill="${RUST}"/>`]
  };
  const ranges={none:['No project',''],steady:['One steady style','A strip of simple cartoons with short captions. Everything sits in one small area, which is easy to keep consistent.'],mask:['Simple figure, real world','The range jumps along the bottom edge and skips the middle. The gap between the two styles is the point.'],roam:['Experimental','The project covers most of the map. Exciting, but readers need another thread to hold on to.']};
  const areas={none:'',steady:'<path d="M158 246L166 208H224L236 246Z"/>',mask:'<path d="M42 246L60 214H112L108 246ZM196 246L200 214H252L262 246Z"/>',roam:'<path d="M58 246L160 66H200L262 160L240 246Z"/>'};
  demos['pictorial-vocabulary']=root=>{
    const settings={spot:'real',range:'none'};
    root.innerHTML=frame({title:'Where does this drawing live?',lead:'Move one cat around the map, then outline the area that a whole project might use.',
      controls:segments('spot','Drawing',names(spots),'real')+segments('range','Project range',names(ranges),'none'),
      body:`<div class="triangle-stage"><div data-map></div><div data-art></div></div>${reading}`,foot:'The map follows the triangle in Understanding Comics. Drawings and positions are ours.'});
    bind(root,settings,changed=>{
      const [name,text,[x,y],art]=spots[settings.spot];
      root.querySelector('[data-map]').innerHTML=picture(360,290,`Style triangle with ${name.toLowerCase()} marked`,`<path d="M180 20L330 250H30Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><g fill="#f3a45c" opacity=".45" stroke="${RUST}" stroke-width="2">${areas[settings.range]}</g>${Object.values(spots).map(([,,[a,b]])=>`<circle cx="${a}" cy="${b}" r="4.5" fill="#9aa1bd"/>`).join('')}<circle cx="${x}" cy="${y}" r="11" fill="${BLUE}" stroke="#fff" stroke-width="3"/><g font-size="14" fill="${INK}" font-weight="600"><text x="196" y="22">Shape</text><text x="8" y="276">Resemblance</text><text x="352" y="276" text-anchor="end">Meaning</text></g>`);
      root.querySelector('[data-art]').innerHTML=picture(200,170,name+' version of a cat',art);
      if(changed==='range'&&settings.range!=='none')say(root,...ranges[settings.range]);else say(root,name,text);
    });
  };

  /* 3. Masking */
  const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0Q-3-40-10-74L-2-66L3-92L6-60L14-78Q6-40 9 0Z" fill="#4b3b34"/><g stroke="#2c211c" stroke-width="1" opacity=".7">${times(9,i=>`<path d="M${-4+i} ${-4-i*6}q2-9 0-17"/>`)}</g>${times(75,i=>{const a=noise(i+x)*6.283,r=Math.sqrt(noise(i+x+40))*42;return `<ellipse cx="${(Math.cos(a)*r*1.15).toFixed(1)}" cy="${(-104+Math.sin(a)*r).toFixed(1)}" rx="7" ry="4" transform="rotate(${(noise(i)*180).toFixed()} ${(Math.cos(a)*r*1.15).toFixed(1)} ${(-104+Math.sin(a)*r).toFixed(1)})" fill="${['#33563f','#4d7a55','#6d9a68','#27432f'][i%4]}"/>`;})}</g>`;
  const worldReal=`<defs><linearGradient id="mask-sky" x2="0" y2="1"><stop stop-color="#8fb0cf"/><stop offset="1" stop-color="#f3e2c4"/></linearGradient></defs><rect width="400" height="240" fill="url(#mask-sky)"/><path d="M0 130L50 96L86 112L140 66L196 116L238 90L300 122L350 84L400 118V240H0Z" fill="#8595ab"/><path d="M140 66L152 92L142 100L160 116L196 116ZM350 84L356 104L372 108L400 118Z" fill="#6c7c94"/><path d="M0 168Q90 132 190 160T400 146V240H0Z" fill="#7b8f62"/><path d="M168 240Q196 200 180 178Q170 164 196 156L204 157Q188 168 200 182Q222 206 226 240Z" fill="#cbb28a"/><g stroke="#51653f" stroke-width="1.2">${times(150,i=>`<path d="M${(noise(i+3)*400).toFixed()} ${(172+noise(i+61)*66).toFixed()}l${(noise(i)*4-2).toFixed(1)}-7"/>`)}</g>${tree(48,206,1)}${tree(352,214,1.1)}${tree(284,176,.55)}${tree(112,174,.45)}`;
  const worldSimple=`<rect width="400" height="240" fill="#e6ecfb"/><path d="M0 170Q200 130 400 170V240H0Z" fill="#cfe0c8"/><g fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"><path d="M0 170Q200 130 400 170M60 170V130M340 170V130"/><circle cx="60" cy="108" r="24" fill="#fff"/><circle cx="340" cy="108" r="24" fill="#fff"/></g>`;
  const walkerSimple=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M186 206V228M206 206V228M170 164L152 186M222 164L236 184" fill="none"/><path d="M176 150H216L224 208H168Z" fill="#f3a45c"/><circle cx="196" cy="118" r="30" fill="#fff"/><path d="M176 146Q196 158 217 146" fill="none" stroke="${BLUE}" stroke-width="9"/></g><g fill="${INK}"><circle cx="187" cy="116" r="3.6"/><circle cx="206" cy="116" r="3.6"/></g><path d="M191 130H202" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const walkerReal=`<defs><linearGradient id="mask-skin"><stop stop-color="#e3b18c"/><stop offset=".6" stop-color="#c58a62"/><stop offset="1" stop-color="#8a5638"/></linearGradient><linearGradient id="mask-coat"><stop stop-color="#c98547"/><stop offset="1" stop-color="#6f3f1c"/></linearGradient></defs><path d="M184 204L182 230H194L196 206L200 230H212L210 204Z" fill="#34405a"/><path d="M174 152Q196 144 218 152L228 190L222 194L218 176L222 210H170L174 176L166 194L160 188Z" fill="url(#mask-coat)"/><g stroke="#4f2c12" stroke-width="1.2" fill="none"><path d="M196 156V208M180 164Q184 180 178 204M212 164Q208 184 214 204M186 190H192M200 190H208"/>${times(16,i=>`<path d="M${206+i%4*3} ${160+i*3}l7 5" opacity=".6"/>`)}</g><path d="M180 112Q178 92 197 91T216 114Q215 132 206 141Q197 148 188 141Q180 132 180 112Z" fill="url(#mask-skin)"/><path d="M177 116Q172 84 198 82Q224 84 219 118Q214 104 206 99Q192 108 183 102Z" fill="#3a271d"/><g fill="none" stroke="#3a271d" stroke-width="1.6" stroke-linecap="round"><path d="M185 111Q189 108 193 111M202 111Q206 108 211 111M198 113L196 124Q198 127 202 125M191 133Q198 136 205 132M187 126Q185 130 188 133" /></g><g fill="#2a1c14"><circle cx="189.500" cy="115.500" r="1.9"/><circle cx="206.500" cy="115.500" r="1.9"/></g><path d="M178 146Q196 158 218 146L220 156Q196 166 176 156Z" fill="#40508c"/><path d="M204 158L212 184L222 182L214 154Z" fill="#35447a"/>`;
  demos['masking-effect']=root=>{
    const settings={figure:'simple',world:'real'};
    const notes={simple:{real:['Masked','A simple walker in a detailed place. In McCloud’s theory you walk with them and look around.'],simple:['All simple','Everything is an idea of itself. The story moves fast, but the place gives you little to explore.']},real:{real:['All detailed','A picture of someone, somewhere. You are watching a particular person.'],simple:['Reversed','Now the person is the most detailed thing here, so they become the thing to examine.']}};
    root.innerHTML=frame({title:'Who is on this path?',lead:'Change the figure and the world separately. Ask yourself where you are standing each time.',
      controls:segments('figure','Figure',[['simple','Simple'],['real','Detailed']],'simple')+segments('world','World',[['simple','Simple'],['real','Detailed']],'real'),
      body:`<div class="wide-stage" data-scene></div>${reading}`,foot:'Original drawings. The effect is a theory, and people respond differently.'});
    bind(root,settings,()=>{
      const word=v=>v==='real'?'detailed':'simple';
      root.querySelector('[data-scene]').innerHTML=picture(400,240,`A ${word(settings.figure)} walker in a ${word(settings.world)} landscape`,(settings.world==='real'?worldReal:worldSimple)+(settings.figure==='real'?walkerReal:walkerSimple)+border(400,240));
      say(root,...notes[settings.figure][settings.world]);
    });
  };

  /* 4. Panel economy */
  const ground='<path d="M0 76H120V96H0Z" fill="#a9c99f"/>',sky=(c='#dcebfa')=>`<rect width="120" height="96" fill="${c}"/>`;
  const kite=(x,y,s=1,r=0,patch=false)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0-18L13 0L0 20L-13 0Z" fill="${RUST}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M0-18V20M-13 0H13" stroke="${INK}" stroke-width="1.5"/><path d="M0 20q6 7 0 13t0 12" fill="none" stroke="${INK}" stroke-width="2"/>${patch?'<path d="M-2 2L9-5L12 5L2 11Z" fill="#fff" stroke="#232638" stroke-width="1.5"/>':''}</g>`;
  const kid=(x,mood='',arm='M0-14L14-26')=>`<g transform="translate(${x} 80)" stroke="${INK}" stroke-width="3" stroke-linecap="round" fill="none"><path d="M0-22V-8L-6 4M0-8L6 4M0-18L-9-10${arm}"/><circle cy="-31" r="8.5" fill="#fff"/>${mood==='sad'?'<path d="M-3-27Q0-30 3-27" stroke-width="2"/>':mood==='glad'?'<path d="M-3-29Q0-25 3-29" stroke-width="2"/>':''}</g>`;
  const oak=(x=88)=>`<path d="M${x-4} 80V48H${x+4}V80Z" fill="#6b4a34"/><circle cx="${x}" cy="36" r="24" fill="#4f8a5b"/><circle cx="${x-15}" cy="46" r="13" fill="#4f8a5b"/>`;
  const story=[
    ['A child stands in a field with a new kite.',sky()+ground+kid(40,'glad','M0-18L16-20')+kite(66,54,.8)],
    ['The wind picks up.',sky()+ground+'<g fill="none" stroke="#7f95b5" stroke-width="3" stroke-linecap="round"><path d="M10 28H64Q76 28 74 19T62 18M24 42H92Q106 42 103 54T90 54M8 56H52"/></g>'],
    ['The kite climbs into the sky.',sky()+ground+kid(28,'glad')+'<path d="M42 54Q60 52 86 34" fill="none" stroke="#232638"/>'+kite(88,24,.8,20)],
    ['It drifts towards a tree.',sky()+ground+oak(94)+'<path d="M4 70Q24 50 48 30" fill="none" stroke="#232638"/>'+kite(50,24,.7,45)],
    ['The kite is stuck in the tree.',sky('#cdd9e8')+ground+oak(82)+kite(80,34,.7,130)+kid(26,'sad','M0-18L9-10')],
    ['The child climbs a ladder.',sky()+ground+oak(84)+kite(86,26,.7,130)+'<g stroke="#8a5a2b" stroke-width="3"><path d="M44 84L64 34M54 86L74 38M48 74L58 77M52 64L62 67M56 54L66 57"/></g>'+`<g transform="translate(24 -24)">${kid(28,'')}</g>`],
    ['The torn kite gets a patch.',sky('#fff4e4')+kite(60,42,1.7,0,true)],
    ['The patched kite flies at sunset.',sky('#ffd9b0')+'<circle cx="26" cy="66" r="16" fill="#fff0c4"/>'+ground+kid(38,'glad')+'<path d="M52 54Q70 50 90 32" fill="none" stroke="#232638"/>'+kite(92,24,.8,20,true)]
  ];
  const cuts={eight:['Eight panels',[0,1,2,3,4,5,6,7],'Everything is shown. It is clear and unhurried, and there is little left for you to do.'],five:['Five panels',[0,2,4,6,7],'The wind, the drifting, and the ladder are gone. Most people will not miss them.'],three:['Three panels',[0,4,7],'You now supply the flight, the rescue, and the repair. The patch in the last panel is an important clue.'],two:['Two panels',[0,7],'A happy day with a kite. The patch is the only trace of the accident, and many readers will miss it.'],other:['Two, other ending',[0,4],'The same beginning with another last panel. The repair is gone, so this is a sad story.']};
  demos['panel-economy']=root=>{
    const settings={cut:'eight'};
    root.innerHTML=frame({title:'How few panels can tell it?',lead:'Shorten the story. After each cut, retell it aloud and listen for what you added.',
      controls:segments('cut','Version',names(cuts),'eight'),body:`<ol class="economy-stage"></ol>${reading}`,foot:'An original story, drawn for this example.'});
    bind(root,settings,()=>{
      const [name,list,text]=cuts[settings.cut];
      root.querySelector('.economy-stage').innerHTML=list.map(i=>`<li>${picture(120,96,story[i][0],story[i][1]+border(120,96,2.5))}</li>`).join('');
      say(root,name,text);
    });
  };

  /* 5. Transition chart */
  const kitchen='<rect width="120" height="96" fill="#eef0fb"/><path d="M0 72H120V96H0Z" fill="#d9bfa4"/>';
  const toaster=(rise,heat=0)=>`${rise!==null?`<g transform="translate(0 ${-rise})"><path d="M44 46Q42 36 52 36H70Q80 36 78 46V66H44Z" fill="${['#f6dfb4','#e5b777','#b97a3c'][heat]}" stroke="${INK}" stroke-width="2"/></g>`:''}<rect x="30" y="46" width="62" height="34" rx="8" fill="#8a90cf" stroke="${INK}" stroke-width="2.5"/><path d="M92 ${heat?66:54}h8" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  const dozing=(ear=0)=>`<g fill="${INK}"><path d="M22 76Q22 48 58 50Q96 50 96 76Z"/><circle cx="34" cy="60" r="15"/><path d="M22 52L20 ${36-ear}L32 46ZM${36} 46L${46+ear} ${34-ear}L48 54Z"/><path d="M92 70Q112 72 104 82Q80 88 60 80" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g><path d="M25 62q3 3 6 0M37 62q3 3 6 0" fill="none" stroke="${SAND}" stroke-width="2"/>`;
  const alert='<g fill="#232638"><path d="M40 82Q38 50 60 50T82 82Z"/><circle cx="60" cy="40" r="17"/><path d="M45 32L43 14L56 26ZM75 32L77 14L64 26Z"/></g><g fill="#ffd98a"><circle cx="53" cy="40" r="5"/><circle cx="67" cy="40" r="5"/></g><g stroke="#b9520b" stroke-width="3" stroke-linecap="round"><path d="M60 10V3M88 20L95 13M32 20L25 13"/></g>';
  const leap='<g fill="#232638" transform="rotate(-18 60 48)"><ellipse cx="58" cy="50" rx="28" ry="11"/><circle cx="88" cy="42" r="11"/><path d="M80 34L80 22L88 31ZM90 31L98 22L98 36Z"/><path d="M34 54L16 66M42 58L28 74M78 58L94 66M70 60L84 74M32 46Q12 44 10 28" stroke="#232638" stroke-width="6" stroke-linecap="round" fill="none"/></g><path d="M12 84Q26 74 38 70" stroke="#7f89a6" stroke-width="3" stroke-dasharray="4 5" fill="none"/>';
  const cupArt='<g transform="translate(56 58)"><path d="M-20-14H20L14 18H-14Z" fill="#f3a45c" stroke="#232638" stroke-width="2.5"/><path d="M19-8q16 2 9 13t-13 5" fill="none" stroke="#232638" stroke-width="4"/><path d="M-6-22q6-7 0-14M6-22q6-7 0-14" fill="none" stroke="#7f89a6" stroke-width="3" stroke-linecap="round"/></g>';
  const windowArt='<rect x="26" y="8" width="68" height="58" fill="#a9c6ea" stroke="#fff" stroke-width="5"/><path d="M60 8V66M26 37H94" stroke="#fff" stroke-width="5"/><path d="M36 18l-3 9M48 24l-3 9M72 16l-3 9M84 26l-3 9M40 46l-3 9M76 46l-3 9" stroke="#5f86bd" stroke-width="2.5" stroke-linecap="round"/>';
  const clockArt='<circle cx="60" cy="40" r="27" fill="#fff" stroke="#232638" stroke-width="3"/><path d="M60 40V22M60 40L72 47" stroke="#232638" stroke-width="3.5" stroke-linecap="round"/>';
  const evening='<rect width="120" height="96" fill="#2a2f62"/><circle cx="92" cy="22" r="10" fill="#fff"/><path d="M0 66H120M0 78H120M12 56V96M36 56V96M60 56V96M84 56V96M108 56V96" stroke="#8a90cf" stroke-width="5"/><g fill="#0d0f24"><path d="M38 62Q38 36 52 36T66 62Z"/><circle cx="52" cy="30" r="11"/><path d="M42 26L41 14L50 21ZM62 26L63 14L54 21Z"/></g>';
  const strips={
    event:['Event-led','Things happen. Mostly action, one glance at the cat, and one jump in time.',[['Bread above a toaster',kitchen+toaster(18)],['Bread goes down',kitchen+toaster(-4,1)],['Toast pops up',kitchen+toaster(24,2)],['A cat is startled',kitchen+alert],['The cat leaps',kitchen+leap],['That evening, the cat sits on a fence',evening]],['action','action','subject','action','scene']],
    mood:['Mood-led','Nothing happens until the last picture, when an ear moves. You are simply in the kitchen.',[['Rain on the window',kitchen+windowArt],['A steaming cup',kitchen+cupArt],['A wall clock',kitchen+clockArt],['A toaster',kitchen+toaster(null)],['A sleeping cat',kitchen+dozing()],['The cat’s ears lift a little',kitchen+dozing(5)]],['aspect','aspect','aspect','aspect','moment']],
    slow:['Slowed down','The same toast as the first version, in tiny steps. The wait becomes the story.',[['Toast low in the toaster',kitchen+toaster(-6,0)],['Slightly browner',kitchen+toaster(-6,1)],['Browner still',kitchen+toaster(-4,1)],['Starting to rise',kitchen+toaster(2,2)],['Halfway up',kitchen+toaster(9,2)],['The toast pops up',kitchen+toaster(26,2)]],['moment','moment','moment','moment','action']]
  };
  const kinds=[['moment','Moment to moment'],['action','Action to action'],['subject','Subject to subject'],['scene','Scene to scene'],['aspect','Aspect to aspect'],['non','Non sequitur']];
  /* Panel transitions has two examples: name one gap (layout-demos.js), then count the gaps in a sequence. */
  const nameTheGap=demos['panel-transitions'];
  demos['panel-transitions']=page=>{
    page.innerHTML='<div></div><div></div>';nameTheGap(page.firstChild);const root=page.lastChild;
    const settings={strip:'event'};let tags=[];
    root.innerHTML=frame({title:'Count the gaps.',lead:'Compare three breakfasts. If you would name a gap differently, change it and watch the chart.',
      controls:segments('strip','Sequence',names(strips),'event'),
      body:`<ol class="economy-stage chart-strip"></ol><div class="chart-layout"><div class="gap-list"></div><div class="tally" role="group" aria-label="Transition counts"></div></div>${reading}`,foot:'Categories: Scott McCloud, Understanding Comics (1993). Original drawings; the starting labels are our reading.'});
    const tally=()=>{root.querySelector('.tally').innerHTML=kinds.map(([id,name])=>{const n=tags.filter(t=>t===id).length;return `<div><span>${name}</span><i aria-hidden="true"><b style="width:${n/tags.length*100}%"></b></i><strong>${n}</strong></div>`;}).join('');};
    bind(root,settings,()=>{
      const [name,text,panels,start]=strips[settings.strip];tags=[...start];
      root.querySelector('.chart-strip').innerHTML=panels.map(([label,art],i)=>`<li>${picture(120,96,label,art+border(120,96,2.5))}<span>${i+1}</span></li>`).join('');
      root.querySelector('.gap-list').innerHTML=tags.map((tag,i)=>`<label>${i+1} to ${i+2}<select data-gap-type="${i}">${kinds.map(([id,label])=>`<option value="${id}"${id===tag?' selected':''}>${label}</option>`).join('')}</select></label>`).join('');
      root.querySelectorAll('[data-gap-type]').forEach(el=>el.addEventListener('change',()=>{tags[el.dataset.gapType]=el.value;tally();}));
      tally();say(root,name,text);
    });
  };

  /* 6. Time as space. Each layout lists [x, y, width, height, border, content]. */
  const head=(x,flip,mouth)=>`<g transform="translate(${x} 74) scale(${flip?-1:1} 1)"><path d="M-24 58Q-24 22 0 22T24 58Z" fill="${flip?'#f3a45c':'#8a90cf'}"/><circle r="22" fill="#fff"/><path d="${flip?'M-22 0Q-22-26 2-24Q24-20 21-2Q8-14-6-10Q-14-8-22 0Z':'M-21-4Q-20-28 4-24Q26-18 21 8Q18-6 8-10Q-8-4-21-4Z'}" fill="${INK}"/><circle cx="10" cy="0" r="2.6"/>${mouth?'<ellipse cx="9" cy="11" rx="4" ry="3.500"/>':'<path d="M5 11H13" stroke="#232638" stroke-width="2.5" stroke-linecap="round"/>'}</g>`;
  const balloon=(x,y,w,text,tail)=>`<rect x="${x}" y="${y}" width="${w}" height="24" rx="11" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${tail-5} ${y+23}l4 9l5-9" fill="#fff" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M${tail-4} ${y+22.500}h8" stroke="#fff" stroke-width="3"/><text x="${x+w/2}" y="${y+16}" text-anchor="middle" font-size="11.500" fill="${INK}" ${HAND}>${text}</text>`;
  const pauses={
    short:['One beat','A short silence. Someone thinks, then answers.',[[10,20,100,130],[120,20,100,130],[230,20,100,130]]],
    repeat:['More panels','Three beats of nothing. You wait along with them, and the answer sounds less certain.',[[10,20,100,130],[118,20,100,130],[226,20,100,130],[334,20,100,130],[442,20,100,130]]],
    gutter:['Wider gap','The panels are the same as in the first version. Only the paper between them has grown.',[[10,20,100,130],[180,20,100,130],[350,20,100,130]]],
    wide:['Wider panel','One moment, but a long shape. The empty room beside the face does the waiting.',[[10,20,100,130],[120,20,264,130],[394,20,100,130]]],
    open:['No border','Nothing closes the moment, so it is hard to say when it ends.',[[10,20,100,130],[120,20,200,130,'none'],[330,20,100,130]]],
    bleed:['Off the page','The picture runs over the top and bottom edges. Time leaks out of the panel and into the scene.',[[10,20,100,130],[120,0,240,170,'bleed'],[370,20,100,130]]]
  };
  demos['panel-time']=root=>{
    const settings={pause:'short',sound:'none'};
    root.innerHTML=frame({title:'How long is the silence?',lead:'Guess the seconds before the answer comes, then change only the page.',
      controls:segments('pause','Pause',names(pauses),'short')+segments('sound','In the silent panel',[['none','Silence'],['tick','A small sound'],['talk','Someone speaks']],'none'),
      body:`<div class="time-stage" tabindex="0" role="region" aria-label="Page preview"></div>${reading}`,foot:'Original drawings. On phones, the page scrolls sideways.'});
    bind(root,settings,()=>{
      const [name,text,panels]=pauses[settings.pause],last=panels.length-1,end=panels[last][0]+panels[last][2]+10;
      const body=panels.map(([x,y,w,h,edge],i)=>{
        const middle=i&&i<last,shift=y?0:20,speaker=w>150?w*.68:w/2;
        const wall=middle?`<rect width="${w}" height="${h}" fill="${edge==='none'?'#fff':'#dfe4f8'}"/>${edge==='bleed'?`<path d="M${speaker-24} 151h48v19h-48Z" fill="#f3a45c"/>`:''}${w>150?`<g transform="translate(${w*.22} ${46+shift})"><rect x="-26" y="-26" width="52" height="52" fill="#cfe0f6" stroke="#9aa6c6" stroke-width="3"/><path d="M0-26V26M-26 0H26" stroke="#9aa6c6" stroke-width="3"/></g>`:''}`:`<rect width="${w}" height="${h}" fill="#fff4e4"/>`;
        const art=i===0?head(w/2,false,true)+balloon(6,6,88,'Do you like it?',48):i===last?head(w/2,true,true)+balloon(10,6,80,'It’s… bold.',52):`<g transform="translate(0 ${shift})">${head(speaker,true,settings.sound==='talk'&&i===1)}${settings.sound==='tick'?`<text x="${speaker-42}" y="26" font-size="14" font-style="italic" fill="${RUST}" ${HAND}>tik</text>`:settings.sound==='talk'&&i===1?balloon(speaker-38,6,76,'Hm. Well…',speaker+2):''}</g>`;
        return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${wall}${art}${edge?'':border(w,h,3)}</svg>`;
      }).join('');
      root.querySelector('.time-stage').innerHTML=picture(end,170,`${name}: a question, a pause, and an answer in ${panels.length} panels`,`<rect width="${end}" height="170" fill="#fff"/>${body}`,'time-page').replace('<svg','<svg style="--w:'+end+'"');
      root.querySelector('.time-stage').scrollLeft=0;
      say(root,name,text+(settings.sound==='tick'?' The small sound gives the silence a measure.':settings.sound==='talk'?' With words in it, the panel lasts at least as long as they take to say.':''));
    });
  };

  /* 7. Motion */
  const plane=(x,y,extra='')=>`<g transform="translate(${x} ${y}) rotate(-6) scale(1.25)" ${extra}><path d="M-30-10L34-4L-12 6Z" fill="#fff"/><path d="M-12 6L34-4L-8 18Z" fill="#c3c9ea"/><path d="M-30-10L34-4L-12 6ZM-12 6L-8 18L34-4M-8 18L2 5" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
  const street=`<rect width="420" height="210" fill="#d3e4f7"/><g stroke="${INK}" stroke-width="2.4"><path d="M0 210V120H64V210ZM76 210V96L110 70L144 96V210ZM156 210V130H226V210ZM238 210V104H296V210ZM308 210V126L344 98L380 126V210ZM392 210V112H420V210Z" fill="#f4e6d3"/><g fill="#8fa3c8">${[[14,136],[38,136],[92,112],[118,112],[170,146],[202,146],[250,120],[274,120],[324,142],[352,142],[92,150],[118,150],[250,156],[274,156],[402,130]].map(([x,y])=>`<rect x="${x}" y="${y}" width="13" height="17"/>`).join('')}</g></g>`;
  const rush=`<rect width="420" height="210" fill="#d3e4f7"/>${times(64,i=>{const y=6+i*3.25,x=noise(i)*300-60;return `<path d="M${x.toFixed()} ${y.toFixed(1)}h${(120+noise(i+9)*260).toFixed()}" stroke="${y<100?['#fff','#a8c3e4','#b9d1ec'][i%3]:['#f4e6d3','#8fa3c8','#d8b994','#5d6484'][i%4]}" stroke-width="${(2+noise(i+30)*4).toFixed(1)}"/>`;})}`;
  const motions={
    none:['No cue','It could be flying, hanging on a string, or falling.'],
    lines:['Motion lines','A drawn path shows where it came from. You watch it from the street.'],
    ghosts:['Repeated images','Earlier positions stay visible, so the curve of the flight can be read.'],
    streak:['Streaked subject','The plane is too fast for the picture. You sense speed, but lose its shape.'],
    ride:['Streaked background','The plane is sharp and the street is not. Now you are flying beside it.'],
    split:['Divided scene','One street, three panels. The place stays still, and time passes from left to right.'],
    wrong:['Reversed lines','The nose points one way and the lines another. Which do you believe?']
  };
  demos['still-motion']=root=>{
    const settings={cue:'none'};
    root.innerHTML=frame({title:'Make it fly without moving it.',lead:'The plane is the same drawing every time. Compare where you seem to be standing.',
      controls:segments('cue','Motion cue',names(motions),'none'),body:`<div class="wide-stage" data-scene></div>${reading}`,foot:'Original drawings. Nothing here is animated.'});
    bind(root,settings,()=>{
      const c=settings.cue,trail=side=>`<g fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" ${side<0?'transform="translate(506 0) scale(-1 1)"':''}><path d="M34 128Q120 116 196 78M58 104Q128 94 196 64M22 150Q120 136 206 94"/></g>`;
      const art={none:street+plane(250,62),lines:street+trail(1)+plane(250,62),ghosts:street+[[60,132,.22],[112,106,.35],[172,80,.55]].map(([x,y,o])=>plane(x,y,`opacity="${o}"`)).join('')+plane(250,62),
        streak:street+times(9,i=>plane(250-i*13,62+i*2.2,`opacity="${(.34-i*.03).toFixed(2)}"`))+`<g stroke="#fff" stroke-width="3" opacity=".9">${times(8,i=>`<path d="M${112+i*7} ${48+i*5}H${214+i*8}"/>`)}</g>`,
        ride:rush+plane(220,96),split:street+plane(66,120)+plane(204,66)+plane(346,40)+`<path d="M136 0V210M280 0V210" stroke="${INK}" stroke-width="15"/><path d="M136 0V210M280 0V210" stroke="#fff" stroke-width="10"/>`,wrong:street+trail(-1)+plane(250,62)}[c];
      root.querySelector('[data-scene]').innerHTML=picture(420,210,'A paper plane over a street. '+motions[c][0],art+border(420,210));
      say(root,...motions[c]);
    });
  };

  /* 8. Expressive line. One set of points, redrawn by five different hands. */
  const oval=(cx,cy,rx,ry,from=0,to=6.2832,n=20)=>Array.from({length:n+1},(_,i)=>{const a=from+(to-from)*i/n;return [cx+Math.cos(a)*rx,cy+Math.sin(a)*ry];});
  const figure=[oval(110,92,42,52),oval(110,70,46,40,3.0,6.42,12),[[68,82],[84,58],[104,64],[128,52],[152,84]],[[94,142],[92,158],[60,170],[36,196],[30,222]],[[126,142],[128,158],[160,170],[184,196],[190,222]],[[112,92],[106,112],[115,115]],[[96,128],[110,129],[124,128]],[[84,84],[91,82],[99,84]],[[121,84],[129,82],[136,84]]];
  const smooth=p=>p.length<3?'M'+p.join('L'):`M${p[0]}`+p.slice(0,-1).map((q,i)=>{const a=p[i-1]||q,b=p[i+1],c=p[i+2]||b;return `C${(q[0]+(b[0]-a[0])/6).toFixed(1)} ${(q[1]+(b[1]-a[1])/6).toFixed(1)} ${(b[0]-(c[0]-q[0])/6).toFixed(1)} ${(b[1]-(c[1]-q[1])/6).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;}).join('');
  const straight=p=>'M'+p.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L');
  const divide=(p,step)=>p.slice(0,-1).flatMap((a,i)=>{const b=p[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/step));return Array.from({length:n},(_,k)=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]);}).concat([p.at(-1)]);
  const shift=(p,step,by,wild)=>divide(p,step).map((q,i,all)=>{if(!i||i===all.length-1)return q;const b=all[i+1],l=Math.hypot(b[0]-q[0],b[1]-q[1])||1,d=wild?(noise(i*3+q[0])-.5)*2*by:(i%2?by:-by);return [q[0]-(b[1]-q[1])/l*d,q[1]+(b[0]-q[0])/l*d];});
  const hands={
    soft:['Soft curve','Open and even. The person seems calm, perhaps kind.',p=>`<path d="${smooth(p)}" stroke-width="3.4"/>`],
    ruler:['Ruled','Straight lines and corners. Controlled, formal, a little distant.',p=>`<path d="${straight(p.length>12?p.filter((_,i)=>i%4===0||i===p.length-1):p)}" stroke-width="4" stroke-linejoin="miter"/>`],
    jagged:['Jagged','Every edge is a set of points. The same mouth now looks tense.',p=>`<path d="${straight(shift(p,6,2.8,false))}" stroke-width="2.6" stroke-linejoin="miter"/>`],
    shaky:['Trembling','The line cannot settle, so the person seems old, cold, or afraid.',p=>`<path d="${smooth(shift(p,5,2.4,true))}" stroke-width="1.8"/>`],
    brush:['Heavy brush','Thick, wet, and fast. There is weight behind this silence.',p=>`<path d="${smooth(p)}" stroke-width="8.5"/><path d="${smooth(shift(p,14,3,true))}" stroke-width="4" opacity=".75"/>`]
  };
  const spiral=Array.from({length:150},(_,i)=>{const a=i*.27,r=i*1.25;return [110+Math.cos(a)*r,92+Math.sin(a)*r];});
  const backs={
    plain:['Empty','' ,''],
    glow:['Soft light',' The light behind makes them seem at peace.',`<defs><radialGradient id="line-glow" cx=".5" cy=".42" r=".6"><stop stop-color="#fffbe8"/><stop offset=".5" stop-color="#ffe5b0"/><stop offset="1" stop-color="#f3b777"/></radialGradient></defs><rect width="220" height="222" fill="url(#line-glow)"/>`],
    rays:['Rays',' The rays announce something: a shock, or an idea.',`<rect width="220" height="222" fill="#fff"/><g fill="#c9ccf3">${times(24,i=>{const a=i*.2618,b=a+.11;return `<path d="M${(110+Math.cos(a)*68).toFixed()} ${(92+Math.sin(a)*74).toFixed()}L${(110+Math.cos(a-.03)*240).toFixed()} ${(92+Math.sin(a-.03)*240).toFixed()}L${(110+Math.cos(b)*240).toFixed()} ${(92+Math.sin(b)*240).toFixed()}Z"/>`;})}</g>`],
    rain:['Falling lines',' The falling lines press down, so the calm looks like sadness.',`<rect width="220" height="222" fill="#dfe4ee"/><g stroke="#7f8cab" stroke-width="2">${times(70,i=>`<path d="M${(noise(i+5)*220).toFixed()} ${(noise(i+80)*200-20).toFixed()}v${(24+noise(i)*46).toFixed()}"/>`)}</g>`],
    whirl:['Whirl',' The whirl makes the room turn, and we assume that they feel it.',`<rect width="220" height="222" fill="#f1ecfb"/><path d="${smooth(spiral)}" fill="none" stroke="#b9a5dc" stroke-width="7"/>`]
  };
  demos['expressive-line']=root=>{
    const settings={hand:'soft',back:'plain'};
    root.innerHTML=frame({title:'What is this person feeling?',lead:'The face has the same neutral expression in all twenty-five versions.',
      controls:segments('hand','Line',names(hands),'soft')+segments('back','Background',names(backs),'plain'),body:`<div class="face-stage"></div>${reading}`,foot:'Original drawings. Your reading may differ, and that is worth knowing.'});
    bind(root,settings,()=>{
      const [name,text,draw]=hands[settings.hand],[backName,extra,back]=backs[settings.back];
      root.querySelector('.face-stage').innerHTML=picture(220,222,`A neutral face drawn with a ${name.toLowerCase()} line. Background: ${backName.toLowerCase()}`,`<rect width="220" height="222" fill="#fff"/>${back}<path d="${smooth(figure[3])}L190 222L184 196L160 170L128 158L126 142L94 142Z" fill="#fff"/><path d="${smooth(figure[0])}Z" fill="#fff"/><g fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${figure.map(draw).join('')}</g><g fill="${INK}"><circle cx="92" cy="92" r="3.4"/><circle cx="129" cy="92" r="3.4"/></g>${border(220,222)}`);
      say(root,name,text+extra);
    });
  };

  /* 9. Symbols */
  const subjects={
    person:['Person',`<path d="M48 190Q50 142 100 142T152 190Z" fill="#8a90cf" stroke="${INK}" stroke-width="3"/><ellipse cx="100" cy="98" rx="38" ry="44" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M62 92Q58 50 102 50T138 92Q124 72 100 74T62 92Z" fill="${INK}"/><circle cx="86" cy="98" r="3.6"/><circle cx="114" cy="98" r="3.6"/><path d="M91 120H109" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`],
    cup:['Cup',`<path d="M20 170H180V190H20Z" fill="#d9bfa4"/><path d="M62 106H134L124 168H72Z" fill="#f3a45c" stroke="${INK}" stroke-width="3"/><path d="M133 116q26 2 15 24t-21 8" fill="none" stroke="${INK}" stroke-width="5"/>`],
    fish:['Fish',`<path d="M20 170H180V190H20Z" fill="#d9bfa4"/><ellipse cx="100" cy="168" rx="70" ry="9" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M52 144Q88 108 128 142L154 122V164L128 148Q88 176 52 144Z" fill="#9fb8d8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><circle cx="70" cy="140" r="4"/><path d="M88 128Q96 142 88 158" fill="none" stroke="${INK}" stroke-width="2.5"/>`]
  };
  const at={person:[100,46],cup:[98,98],fish:[92,116]};
  const marks={
    none:['None',()=>'',{person:'No feeling is stated.',cup:'A cup. Full or empty, hot or cold?',fish:'A fish on a plate. You cannot tell if it is fresh.'}],
    waves:['Wavy lines',(x,y)=>`<g fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round">${[-18,0,18].map(d=>`<path d="M${x+d} ${y-6}q8-9 0-18t0-18"/>`).join('')}</g>`,{person:'Anger, fever, or a missed shower. The mark needs help from the face or the story.',cup:'Steam. Something you could really see.',fish:'A smell. The same lines, for something that nobody can see.'}],
    drops:['Drops',(x,y,s)=>`<g fill="#bfe0f7" stroke="${INK}" stroke-width="2.5">${(s==='person'?[[52,66,-50],[148,66,50],[40,92,-75],[160,92,75]]:[[x-34,y-14,-45],[x,y-26,0],[x+34,y-14,45]]).map(([a,b,r])=>`<path d="M0-10Q8 2 0 6T0-10Z" transform="translate(${a} ${b}) rotate(${r})"/>`).join('')}</g>`,{person:'Nerves or effort. They no longer look like real sweat, and no one minds.',cup:'Splashing. On an object, drops go back to being drops.',fish:'Wet, or just caught. Or a very nervous fish.'}],
    hearts:['Hearts',(x,y)=>`<g fill="${RUST}">${[[-24,-16,1],[8,-34,1.35]].map(([a,b,s])=>`<path transform="translate(${x+a} ${y+b}) scale(${s})" d="M0 8L-9-2Q-10-10-4-10Q0-10 0-5Q0-10 4-10Q10-10 9-2Z"/>`).join('')}</g>`,{person:'In love, or delighted.',cup:'The feeling belongs to somebody outside the picture who loves this cup.',fish:'A favourite dish, or a fish in love. The subject decides, and here it cannot.'}],
    stars:['Stars & rings',(x,y)=>`<g fill="none" stroke="${INK}" stroke-width="2.5"><ellipse cx="${x}" cy="${y-8}" rx="48" ry="11"/></g><g fill="${SAND}" stroke="${INK}" stroke-width="2">${[[-46,-8],[2,-20],[44,-4]].map(([a,b])=>`<path transform="translate(${x+a} ${y+b})" d="M0-10L3-3L10-3L4 2L7 10L0 5L-7 10L-4 2L-10-3L-3-3Z"/>`).join('')}</g>`,{person:'Dizzy after a knock on the head.',cup:'Magic, perhaps, or newly washed.',fish:'Stunned. Even a fish can borrow the convention.'}],
    sleep:['Letters',(x,y)=>`<g fill="${INK}" font-weight="800" ${HAND}><text x="${x+14}" y="${y+4}" font-size="16">z</text><text x="${x+28}" y="${y-10}" font-size="21">z</text><text x="${x+45}" y="${y-22}" font-size="27">Z</text></g>`,{person:'Asleep, although the eyes are open. The symbol is stronger than the drawing.',cup:'An object that naps. Letters have made it a character.',fish:'Asleep, or a gentle way to say that it is not alive.'}]
  };
  demos['visual-symbols']=root=>{
    const settings={mark:'waves',subject:'cup'};
    root.innerHTML=frame({title:'Same mark, new meaning.',lead:'Start with the wavy lines and move them from the cup to the fish, then to the person.',
      controls:segments('mark','Symbol',names(marks),'waves')+segments('subject','Drawn on',names(subjects),'cup'),body:`<div class="face-stage"></div>${reading}`,foot:'Original drawings of common comics conventions. Meanings vary between cultures.'});
    bind(root,settings,()=>{
      const [name,draw,text]=marks[settings.mark],[subject,art]=subjects[settings.subject];
      root.querySelector('.face-stage').innerHTML=picture(200,206,`${subject} with ${name.toLowerCase()}`,`<rect width="200" height="206" fill="#eef0fb"/><g transform="translate(0 16)">${art}${draw(...at[settings.subject],settings.subject)}</g>${border(200,206)}`);
      say(root,`${name} on a ${subject.toLowerCase()}`,text[settings.subject]);
    });
  };

  /* 10. Words with pictures */
  const cakeOn=(x,y,burnt=true)=>`<g transform="translate(${x} ${y})"><ellipse cy="30" rx="66" ry="10" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-48-14Q-50-28-24-26Q0-40 26-26Q50-26 48-10V26Q0 38-48 26Z" fill="${burnt?'#2e2622':'#e9b872'}" stroke="${INK}" stroke-width="3"/>${burnt?'<path d="M-30-14l8 12l-6 14M8-20l-6 16l9 12M34-10l-7 14" fill="none" stroke="#a7553a" stroke-width="2.5"/>':''}</g>`;
  const smoke=(x,y)=>`<g fill="none" stroke="#8b90a5" stroke-width="7" stroke-linecap="round" opacity=".75">${[-28,0,28].map((d,i)=>`<path d="M${x+d} ${y}q14-16 0-32t0-${30+i*5}"/>`).join('')}</g>`;
  const cookFace=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-40 78Q-38 34 0 34T40 78Z" fill="#8a90cf" stroke="${INK}" stroke-width="3"/><circle r="30" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M-30-4Q-32-34 0-32T30-4Q16-18-2-16T-30-4Z" fill="${INK}"/><circle cx="-9" cy="2" r="3"/><circle cx="11" cy="2" r="3"/><path d="M-8 15Q1 21 11 14" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/></g>`;
  const room='<rect width="360" height="210" fill="#fff4e4"/><path d="M0 164H360V210H0Z" fill="#d9bfa4"/>';
  const cakeScene=room+smoke(232,112)+cakeOn(232,142)+cookFace(82,116);
  const caption=(text,y=0)=>`<rect x="0" y="${y}" width="360" height="34" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="14" y="${y+22}" font-size="13.500" fill="${INK}" ${HAND}>${text}</text>`;
  const speech=(text,w,x=22)=>`<rect x="${x}" y="14" width="${w}" height="36" rx="17" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M76 48l5 22l12-22" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M78 47h13" stroke="#fff" stroke-width="5"/><text x="${x+w/2}" y="37" text-anchor="middle" font-size="14.500" fill="${INK}" ${HAND}>${text}</text>`;
  const glove=`<rect width="360" height="210" fill="#ffe0b8"/><path d="M150 196V120Q122 118 126 96Q134 84 154 96V66Q154 38 186 38T218 66V196Z" fill="${RUST}" stroke="${INK}" stroke-width="3.5"/><path d="M150 172H218" stroke="#fff" stroke-width="7"/>`;
  const combos={
    word:['Word-specific','The caption is complete. The glove is pleasant, but nothing depends on it.',glove,caption('I baked all morning, and the cake still burned.'),'I baked all morning, and the cake still burned.'],
    picture:['Picture-specific','The drawing tells you everything. The word only adds a voice.',cakeScene,speech('Oh.',70,46),'Oh.'],
    duo:['Duo-specific','Both say the same. This suits very young readers or instructions, and feels slow anywhere else.',cakeScene,caption('The cake was burnt and there was smoke.'),'The cake was burnt and there was smoke.'],
    additive:['Additive','The picture shows the cake. The words turn up the volume.',cakeScene,speech('Burnt! To a cinder! To charcoal!',256,16),'Burnt! To a cinder! To charcoal!'],
    parallel:['Parallel','The words belong to another story. You begin to search for a link.',cakeScene,caption('That same evening, the last ferry left without us.'),'That same evening, the last ferry left without us.'],
    montage:['Montage','The word is made of smoke. You see it and read it at once.',room+cakeOn(180,150),`<g transform="translate(-28 0)" fill="none" stroke="#6d7187" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity=".9"><path d="M66 98V34Q96 30 92 48T68 64Q102 62 98 82T66 98"/><path d="M124 36Q118 98 142 98T160 34"/><path d="M190 98Q194 60 188 36Q222 30 218 50T192 68L224 98"/><path d="M250 98Q246 60 252 36L286 96Q290 60 284 32"/><path d="M308 36H350M330 36Q324 70 332 98" /></g>`,'BURNT, drawn in smoke'],
    inter:['Interdependent','The cook says one thing, the kitchen says another. The joke exists only when you have both.',cakeScene,speech('Relax, it’s all going perfectly.',246,16),'Relax, it’s all going perfectly.']
  };
  demos['word-picture-combinations']=root=>{
    const settings={combo:'word',view:'both'};
    root.innerHTML=frame({title:'Which half does the work?',lead:'Pick a combination, then hide the words or the picture.',
      controls:segments('combo','Combination',names(combos),'word')+segments('view','Show',[['both','Both'],['words','Words only'],['picture','Picture only']],'both'),body:`<div class="wide-stage" data-scene></div>${reading}`,foot:'Names: Scott McCloud, Understanding Comics (1993). Original drawings and captions.'});
    bind(root,settings,()=>{
      const [name,text,art,words,plain]=combos[settings.combo],v=settings.view,burnt=settings.combo!=='word';
      const label=(v==='words'?'':burnt?'A smiling cook beside a burnt, smoking cake. ':'An oven glove. ')+(v==='picture'?'Words hidden.':'Words: '+plain);
      root.querySelector('[data-scene]').innerHTML=picture(360,210,settings.combo==='montage'&&v!=='words'?'A burnt cake. '+(v==='both'?'The smoke spells BURNT.':'Words hidden.'):label,(v==='words'?'<rect width="360" height="210" fill="#fff"/>':art)+(v==='picture'?'':words)+border(360,210));
      const lost={words:{word:'Nothing is missing.',picture:'“Oh.” about what?',duo:'You still get the whole message.',additive:'You know that something burnt, but not what.',parallel:'A complete sentence from some other story.',montage:'Still readable, because the drawing is the word.',inter:'It sounds like good news.'},picture:{word:'A glove. The story is gone.',picture:'Nothing important is missing.',duo:'You still get the whole message.',additive:'The accident is clear, only quieter.',parallel:'An ordinary kitchen accident.',montage:'A cake without its cry.',inter:'An accident, but no lie and no joke.'}};
      say(root,name,v==='both'?text:lost[v][settings.combo]);
    });
  };

  /* 11. Colour */
  const lighthouse=(c,{hatch=false,soft=false}={})=>`${soft?`<defs><linearGradient id="hue-sky" x2="0" y2="1"><stop stop-color="${c.sky}"/><stop offset="1" stop-color="${c.sky2}"/></linearGradient><linearGradient id="hue-tower"><stop stop-color="${c.tower}"/><stop offset="1" stop-color="${c.shade}"/></linearGradient><radialGradient id="hue-lamp"><stop stop-color="${c.lamp}" stop-opacity=".9"/><stop offset="1" stop-color="${c.lamp}" stop-opacity="0"/></radialGradient></defs>`:''}<rect width="380" height="230" fill="${soft?'url(#hue-sky)':c.sky}"/>${hatch?`<g stroke="${INK}" stroke-width="1.6">${times(15,i=>`<path d="M0 ${8+i*9}H${i%3?380:240}"/>`)}</g>`:''}<path d="M128 62L0 26V104Z" fill="${c.beam}" opacity="${soft?.35:1}"/><path d="M0 158H380V230H0Z" fill="${c.sea}"/><g fill="none" stroke="${c.wave}" stroke-width="3" stroke-linecap="round"><path d="M196 178q12-8 24 0t24 0M288 196q12-8 24 0t24 0M210 212q12-8 24 0t24 0M320 172q10-7 20 0"/></g><path d="M56 230Q66 158 112 160H172Q204 166 216 230Z" fill="${c.rock}"/><g stroke="${c.line}" stroke-width="${soft?0:3}" stroke-linejoin="round"><path d="M126 80H164L174 162H114Z" fill="${soft?'url(#hue-tower)':c.tower}"/><path d="M122.500 106H168L170.500 128H119.500Z" fill="${c.stripe}"/><rect x="128" y="50" width="34" height="28" fill="${c.lamp}"/><path d="M122 50L145 30L168 50Z" fill="${c.stripe}"/><path d="M120 78H170" stroke-width="5"/></g>${soft?'<circle cx="145" cy="64" r="58" fill="url(#hue-lamp)"/>':''}<g stroke="${c.line}" stroke-width="${soft?1.5:3}" stroke-linejoin="round"><path d="M250 176H330L314 200H264Z" fill="${c.boat}"/><path d="M286 172V122L318 168Z" fill="${c.sail}"/><path d="M262 176Q262 152 271 152T280 176Z" fill="${c.coat}"/><circle cx="271" cy="145" r="8" fill="${c.face}"/></g>`;
  const inks={
    bw:['Black & white','You go straight to the idea: a boat, a light, the dark. Nothing has a surface yet.',lighthouse({sky:'#fff',beam:'#fff',sea:INK,wave:'#fff',rock:'#fff',line:INK,tower:'#fff',stripe:INK,lamp:'#fff',boat:'#fff',sail:'#fff',coat:INK,face:'#fff'},{hatch:true})],
    flat:['Flat colour','Each thing becomes a shape you could pick up. The scene is brighter and less serious.',lighthouse({sky:'#7fc4ee',beam:'#fff2a8',sea:'#2f6fc0',wave:'#cfe6fa',rock:'#a88c6c',line:INK,tower:'#fff',stripe:'#e0483a',lamp:'#ffd23f',boat:'#e98a2b',sail:'#fff',coat:'#3a9a5b',face:'#f3c3a0'})],
    sign:['Signature colour','One colour belongs to one person. You would find that coat again in any other panel.',lighthouse({sky:'#d5d9e3',beam:'#eceef3',sea:'#8b93a8',wave:'#c9cedb',rock:'#a4abbd',line:INK,tower:'#f2f3f7',stripe:'#747c93',lamp:'#fff',boat:'#b7bdcc',sail:'#eceef3',coat:'#d8541a',face:'#fff'})],
    calm:['Calm mood','Neighbouring blues and a warm lamp. The colour itself says “nearly home”.',lighthouse({sky:'#243a6b',sky2:'#7fa2c9',beam:'#ffe9b0',sea:'#2b4f7d',wave:'#7ea3cb',rock:'#1f2f4f',line:'#16223d',tower:'#dbe5f2',shade:'#5f7aa3',stripe:'#3f5f92',lamp:'#ffd98a',boat:'#48618b',sail:'#c8d6e8',coat:'#5d7fae',face:'#e6c9ae'},{soft:true})],
    alarm:['Alarm mood','The drawing has not changed. The same boat now seems to be in danger.',lighthouse({sky:'#3a0d18',sky2:'#d8572a',beam:'#ffcf7a',sea:'#4a1220',wave:'#e0763f',rock:'#1e080e',line:'#16060a',tower:'#f0b48c',shade:'#7c2b26',stripe:'#8d1f22',lamp:'#fff0a6',boat:'#5e1c20',sail:'#e79a70',coat:'#7d2a26',face:'#efb28a'},{soft:true})]
  };
  demos['colour-in-comics']=root=>{
    const settings={ink:'bw',view:'normal'};
    root.innerHTML=frame({title:'What does the colour do?',lead:'The drawing stays the same. Notice what you look at first in each version.',
      controls:segments('ink','Colour',names(inks),'bw')+segments('view','Check',[['normal','As drawn'],['grey','Greyscale']],'normal'),body:`<div class="wide-stage" data-scene></div>${reading}`,foot:'An original drawing in five palettes.'});
    bind(root,settings,()=>{
      const [name,text,art]=inks[settings.ink],stage=root.querySelector('[data-scene]');stage.dataset.view=settings.view;
      stage.innerHTML=picture(380,230,`A small boat near a lighthouse. ${name}${settings.view==='grey'?', shown in greyscale':''}`,art+border(380,230));
      say(root,name,settings.view==='grey'?{bw:'Nothing is lost.',flat:'The coat, the boat, and the tower’s stripes move closer together. The outlines hold them apart.',sign:'The signature is much weaker. A hat or a pattern would help here.',calm:'The lamp is still the brightest point, so the picture works.',alarm:'The danger has gone. It was carried by hue alone.'}[settings.ink]:text);
    });
  };

  /* 12. Six steps */
  const steps=[
    ['Idea or purpose','What is it for?','People waiting at night should feel sure that the bus is coming.','If this is wrong, nothing else can save the project.'],
    ['Form','What kind of thing is it?','A sign on the pole. Not an app, because it must work for everybody who is standing there.','Change this and most of the later work starts again.'],
    ['Idiom','Which family does it belong to?','Public transport signs: plain, durable, and familiar.','This decides what people will expect before they read a word.'],
    ['Structure','What goes in, and in which order?','Next bus first, then the one after. Everything else moves to the side.','Many “it looks messy” problems start here.'],
    ['Craft','How well is it made?','Digits that can be read from ten metres. A light that does not dazzle.','Practice shows most clearly in this layer.'],
    ['Surface','What do people notice first?','A warm glow and a clean, matt finish.','It attracts people, but it cannot carry an empty idea.']
  ];
  demos['six-steps']=root=>{
    const settings={step:'0',order:'make'};
    root.innerHTML=frame({title:'A bus stop sign, layer by layer.',lead:'Choose a layer, then switch between the maker’s order and the passer-by’s order.',
      controls:segments('step','Layer',steps.map(([name],i)=>[i,`${i+1}. ${name}`]),0)+segments('order','Order',[['make','As it is made'],['meet','As people meet it']],'make'),
      body:`<div class="steps-stage"><div data-rings></div><ol class="steps-list"></ol></div>${reading}`,foot:'Step names: Scott McCloud, Understanding Comics (1993). Invented project.'});
    bind(root,settings,()=>{
      const active=Number(settings.step),order=settings.order==='make'?[0,1,2,3,4,5]:[5,4,3,2,1,0];
      const tones=['#23265f','#3438a7','#6065c4','#9094dc','#bfc2ee','#e3e5fa'];
      root.querySelector('[data-rings]').innerHTML=picture(240,240,`Six nested layers with ${steps[active][0].toLowerCase()} highlighted`,[5,4,3,2,1,0].map(i=>`<circle cx="120" cy="120" r="${18+i*19}" fill="${i===active?SAND:tones[i]}" stroke="#fff" stroke-width="2.5"/>`).join('')+steps.map((_,i)=>`<text x="120" y="${i?120-(18+i*19)+15:125}" text-anchor="middle" font-size="13" font-weight="700" fill="${i===active||i>3?INK:'#fff'}">${i+1}</text>`).join(''));
      root.querySelector('.steps-list').innerHTML=order.map(i=>`<li${i===active?' class="active" aria-current="step"':''}><b>${i+1}. ${steps[i][0]}</b><span>${steps[i][1]}</span></li>`).join('');
      say(root,steps[active][0],`${steps[active][2]} ${steps[active][3]}`);
    });
  };

  const box=(x,y,w,h,body='')=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 120 96">${body}${border(120,96,3)}</svg>`;
  Object.assign(sketches,{
    'iconic-abstraction':[[1,8],[2,88],[3,168]].map(([i,x])=>`<svg x="${x}" y="28" width="82" height="72" viewBox="20 8 160 156">${catLevels[i]}</svg>`).join('')+`<text x="258" y="74" font-size="28" font-weight="800" fill="${INK}">CAT</text>`,
    'pictorial-vocabulary':`<path d="M165 8L250 118H80Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="158" y="26" width="14" height="14" fill="${RUST}"/><svg x="94" y="76" width="40" height="38" viewBox="30 8 140 156">${catLevels[1]}</svg><svg x="148" y="78" width="36" height="34" viewBox="30 8 140 156">${catLevels[2]}</svg><text x="196" y="108" font-size="15" font-weight="800" fill="${INK}">CAT</text>`,
    'masking-effect':`<path d="M60 122V60L110 26L150 62L196 18L270 74V122Z" fill="#8595ab"/><path d="M60 122V96Q160 70 270 100V122Z" fill="#7b8f62"/><svg x="122" y="30" width="84" height="92" viewBox="140 84 112 148">${walkerSimple}</svg>`,
    'panel-economy':box(24,30,82,68,story[0][1])+`<g fill="none" stroke="#9aa1bd" stroke-width="2" stroke-dasharray="5 5"><rect x="118" y="32" width="38" height="64"/><rect x="168" y="32" width="38" height="64"/></g>`+box(220,30,82,68,story[7][1]),
    'panel-time':`<g fill="#fff" stroke="${INK}" stroke-width="2.5"><path d="M22 34H72V96H22ZM82 34H236V96H82ZM246 34H304V96H246Z"/></g><g fill="${INK}"><circle cx="138" cy="65" r="4"/><circle cx="158" cy="65" r="4"/><circle cx="178" cy="65" r="4"/></g>`,
    'still-motion':`<g fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"><path d="M50 104Q130 96 190 66M66 86Q130 78 188 54M36 118Q130 112 196 78"/></g>${plane(236,54)}`,
    'expressive-line':`<g fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"><path d="M30 34Q80 4 120 34T210 34T300 34" stroke-width="4"/><path d="M30 68L48 56L58 80L76 54L90 82L108 56L122 80L142 56L158 82L178 54L194 80L214 56L230 82L250 56L266 78L300 64" stroke-width="3" stroke-linejoin="miter"/><path d="M30 104Q120 96 180 106T300 100" stroke-width="10"/></g>`,
    'visual-symbols':`<svg x="20" y="-28" width="150" height="150" viewBox="0 0 200 200">${subjects.cup[1]}${marks.waves[1](98,98)}</svg><svg x="164" y="-28" width="150" height="150" viewBox="0 0 200 200">${subjects.fish[1]}${marks.waves[1](92,116)}</svg>`,
    'word-picture-combinations':`<svg x="60" y="4" width="209" height="122" viewBox="0 0 360 210">${cakeScene}${speech('All fine!',110,30)}${border(360,210,5)}</svg>`,
    'colour-in-comics':['bw','flat','alarm'].map((id,i)=>`<svg x="${14+i*104}" y="26" width="96" height="78" viewBox="76 20 260 210" preserveAspectRatio="xMidYMid slice">${inks[id][2].replaceAll('hue-','sketch-hue-')}</svg>`).join(''),
    'six-steps':[5,4,3,2,1,0].map(i=>`<circle cx="165" cy="65" r="${9+i*10}" fill="${['#ffd98a','#3438a7','#6065c4','#9094dc','#bfc2ee','#fff'][i]}"/>`).join('')
  });
})();
