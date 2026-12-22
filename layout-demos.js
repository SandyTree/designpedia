/* Layout playground, comic pages, panel transitions, and lettering. All scenes are original drawings. */
(() => {
  const {demos,frame,segments,range,bind}=window.DesignpediaPatternDemos;
  const clips=[['Paddle out','#23306b','#7ea6d8'],['Pop up','#3438a7','#f3a45c'],['Bottom turn','#1c5a6b','#8fd0c5'],['Trim','#6b4aa0','#e6b6d8'],['Cutback','#b9520b','#ffd08f'],['Floater','#28506f','#b8d5ec'],['Tube','#155244','#9fd8ae'],['Kick out','#7a2f4f','#f5b7a5']];
  /* Each clip has a different wave so that it can be recognised after the layout changes. */
  const scene=(i,ratio='xMidYMid slice')=>{const [,dark,light]=clips[i],h=[60,48,70,56,40,64,34,58][i];return `<svg viewBox="0 0 160 110" preserveAspectRatio="${ratio}" aria-hidden="true"><rect width="160" height="110" fill="${light}"/><circle cx="${24+i*16}" cy="${20+i%3*7}" r="9" fill="#fff" opacity=".75"/><path d="M0 ${h+14}Q40 ${h-26} 80 ${h+4}T160 ${h-6}V110H0Z" fill="${dark}"/><path d="M0 ${h+32}Q50 ${h+6} 90 ${h+24}T160 ${h+18}V110H0Z" fill="#fff" opacity=".18"/><g transform="translate(${64+i%4*12} ${h-3}) rotate(${i*9-28})"><path d="M-17 7Q0 12 19 5L16 3Q0 7-15 5Z" fill="#fff"/><path d="M-3 5L1-6L7 4M1-6L3-15M2-12L10-9M2-12L-6-8" stroke="#1b1c2b" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="4" cy="-19" r="3.6" fill="#1b1c2b"/></g></svg>`;};
  demos['layout-types']=root=>{
    const layouts={
      grid:['Equal grid','Everything has the same weight. Good for finding and comparing one item among many.'],
      lead:['Lead tile','One large tile claims the first look. The rest become supporting choices.'],
      bento:['Bento','Mixed sizes in a tidy frame. Useful when items differ in importance or type.'],
      masonry:['Masonry','Columns with uneven heights. Pleasant to browse, harder to follow in order.'],
      film:['Filmstrip','One line with a clear sequence. Later items are hidden until you scroll.'],
      zigzag:['Zigzag','Items alternate between two rows. It reads as a journey, but leaves gaps that a grid would fill.'],
      diagonal:['Diagonal','Steps fall across the page. A strong direction, with large empty corners.'],
      collage:['Collage','Overlaps and tilts suggest a table of prints. Mood comes first, lookup comes last.'],
      orbit:['Orbit','A centre with satellites. It shows belonging, but gives no obvious starting point.']
    };
    const settings={layout:'grid',gap:10,order:'off'};
    root.innerHTML=frame({title:'Eight clips, nine layouts.',lead:'Choose an arrangement. The clips and their order in the source never change.',className:'layout-demo',
      controls:segments('layout','Conventional',Object.entries(layouts).slice(0,5).map(([id,[name]])=>[id,name]),'grid')+segments('layout','Unconventional',Object.entries(layouts).slice(5).map(([id,[name]])=>[id,name]),'grid')+range('gap','Gap',0,28,10,' px')+segments('order','Source order',[['off','Hide'],['on','Number the clips']],'off'),
      body:`<div class="layout-scroll" tabindex="0" role="region" aria-label="Layout preview"><ol class="layout-stage">${clips.map(([name],i)=>`<li>${scene(i)}<span class="layout-number" aria-hidden="true">${i+1}</span><span class="layout-caption">${name}</span></li>`).join('')}</ol></div><p class="pattern-reading" data-reading aria-live="polite"></p>`,
      foot:'Original drawings of invented surfing clips. On phones, wide layouts scroll sideways.'});
    bind(root,settings,changed=>{
      const stage=root.querySelector('.layout-stage');
      stage.dataset.layout=settings.layout;stage.dataset.order=settings.order;stage.style.setProperty('--gap',settings.gap+'px');
      if(changed==='layout')root.querySelector('.layout-scroll').scrollLeft=0;
      const [name,text]=layouts[settings.layout];root.querySelector('[data-reading]').innerHTML=`<strong>${name}.</strong> ${text}`;
    });
  };

  /* Panels are [x, y, width, height] on a 300 by 400 page, listed in left-to-right story order. */
  const pages={
    grid:['Regular grid','A steady beat. Each panel gets the same amount of attention.',[[0,0,145,126],[155,0,145,126],[0,137,145,126],[155,137,145,126],[0,274,145,126],[155,274,145,126]]],
    tall:['Tall panel','The tall panel stands beside a stack. The intended path goes down the stack before crossing over.',[[0,0,180,126],[0,137,180,126],[190,0,110,263],[0,274,300,126]],[0,1,2,3]],
    stagger:['Staggered','Uneven widths loosen the rhythm, while the rows stay clear.',[[0,0,105,126],[115,0,185,126],[0,137,185,126],[195,137,105,126],[0,274,125,126],[135,274,165,126]]],
    inset:['Inset','A small close-up sits inside a large scene. Most readers in the study took the outer panel first.',[[0,0,300,250],[186,146,100,90],[0,261,145,139],[155,261,145,139]]],
    splash:['Splash','One image takes the whole page. Time seems to stop.',[[0,0,300,400]]],
    scroll:['Vertical scroll','A webtoon-style column. The wide gap before the last panel is a pause.',[[60,0,180,82],[60,92,180,82],[60,184,180,82],[60,328,180,72]]]
  };
  const art=[
    (w,h)=>`<rect width="${w}" height="${h}" fill="#dfe3fa"/><circle cx="${w*.74}" cy="${h*.26}" r="${Math.min(w,h)*.13}" fill="#fff"/><path d="M0 ${h}V${h*.7}L${w*.3} ${h*.45}L${w*.52} ${h*.72}L${w*.76} ${h*.52}L${w} ${h*.74}V${h}Z" fill="#6a70c9"/>`,
    (w,h)=>`<rect width="${w}" height="${h}" fill="#fff4e4"/>${cat(w*.5,h*.62,Math.min(w,h)/120)}`,
    (w,h)=>`<rect width="${w}" height="${h}" fill="#ffe0b8"/><g stroke="#b9520b" stroke-width="2" opacity=".55">${Array.from({length:9},(_,i)=>`<path d="M0 ${h*(i+.5)/9}H${w*(.2+(i*37%30)/100)}"/>`).join('')}</g>${cat(w*.62,h*.6,Math.min(w,h)/130)}`,
    (w,h)=>`<rect width="${w}" height="${h}" fill="#232638"/><g fill="#ffd98a"><ellipse cx="${w*.36}" cy="${h*.5}" rx="${Math.min(w,h)*.13}" ry="${Math.min(w,h)*.17}"/><ellipse cx="${w*.64}" cy="${h*.5}" rx="${Math.min(w,h)*.13}" ry="${Math.min(w,h)*.17}"/></g><g fill="#232638"><ellipse cx="${w*.36}" cy="${h*.5}" rx="3" ry="${Math.min(w,h)*.12}"/><ellipse cx="${w*.64}" cy="${h*.5}" rx="3" ry="${Math.min(w,h)*.12}"/></g>`
  ];
  const cat=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#232638"><path d="M-26 40Q-30-4 0-6T26 40Z"/><circle cy="-20" r="20"/><path d="M-19-26L-17-48L-3-36ZM19-26L17-48L3-36Z"/><path d="M22 34Q50 30 42 4" fill="none" stroke="#232638" stroke-width="7" stroke-linecap="round"/><g fill="#ffd98a"><circle cx="-7" cy="-21" r="3.4"/><circle cx="7" cy="-21" r="3.4"/></g></g>`;
  demos['comic-page-layouts']=root=>{
    const settings={page:'grid',direction:'ltr',path:'on',gutter:'normal'};
    root.innerHTML=frame({title:'Which panel comes next?',lead:'Guess the order before you look at the numbers, then flip the page to right-to-left.',
      controls:segments('page','Page',Object.entries(pages).map(([id,[name]])=>[id,name]),'grid')+segments('direction','Reading direction',[['ltr','Left to right'],['rtl','Right to left (manga)']],'ltr')+segments('gutter','Gutter',[['none','Thin'],['normal','Normal'],['wide','Wide']],'normal')+segments('path','Intended path',[['on','Show'],['off','Hide']],'on'),
      body:'<div class="comic-stage"></div><p class="pattern-reading" data-reading aria-live="polite"></p>',
      foot:'Original drawings. The path shows the intended order; real readers vary.'});
    bind(root,settings,()=>{
      const [name,text,panels]=pages[settings.page],rtl=settings.direction==='rtl',trim={none:-3.5,normal:0,wide:5}[settings.gutter];
      const placed=panels.map(([x,y,w,h])=>({x:(rtl?300-x-w:x)+trim,y:y+trim,w:w-trim*2,h:h-trim*2}));
      const centre=p=>[p.x+p.w/2,p.y+p.h/2];
      if(settings.page==='inset')placed[0].mark=[rtl?placed[0].x+placed[0].w-52:placed[0].x+52,placed[0].y+48];
      const marks=placed.map(p=>p.mark||centre(p));
      root.querySelector('.comic-stage').innerHTML=`<svg viewBox="-12 -12 324 424" role="img" aria-label="${name}, ${placed.length} ${placed.length===1?'panel':'panels'}, read ${rtl?'right to left':'left to right'}"><rect x="-12" y="-12" width="324" height="424" fill="#fff"/>${placed.map((p,i)=>`<svg x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" viewBox="0 0 ${p.w} ${p.h}">${art[settings.page==='splash'?2:i%4](p.w,p.h)}<rect width="${p.w}" height="${p.h}" fill="none" stroke="#232638" stroke-width="5"/></svg>`).join('')}${settings.path==='on'?`<polyline points="${marks.map(m=>m.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><polyline points="${marks.map(m=>m.join(',')).join(' ')}" fill="none" stroke="#3438a7" stroke-width="3" stroke-dasharray="7 5" stroke-linejoin="round"/>${marks.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="14" fill="#3438a7" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${i+1}</text>`).join('')}`:''}</svg>`;
      root.querySelector('[data-reading]').innerHTML=`<strong>${name}.</strong> ${text}`;
    });
  };

  const kettle=(x,y,steam=0)=>`<g transform="translate(${x} ${y})"><path d="M-26 22Q-32-16 0-18T26 22Z" fill="#3438a7"/><path d="M24-4L42-14L44-8L27 10Z" fill="#3438a7"/><path d="M-16-14Q0-42 16-14" fill="none" stroke="#232638" stroke-width="5"/>${Array.from({length:steam},(_,i)=>`<path d="M${46+i*9} ${-18-i*5}q7-9 0-18t0-18" fill="none" stroke="#7f89a6" stroke-width="3.5" stroke-linecap="round"/>`).join('')}</g>`;
  const cup=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18-14H18L13 18H-13Z" fill="#f3a45c"/><path d="M17-8q15 2 9 13t-13 5" fill="none" stroke="#f3a45c" stroke-width="5"/></g>`;
  const table='<path d="M0 104H160V130H0Z" fill="#d9bfa4"/>',room='<rect width="160" height="130" fill="#eef0fb"/>';
  const hillside=night=>`<rect width="160" height="130" fill="${night?'#2a2f62':'#cfe3f6'}"/><circle cx="122" cy="30" r="13" fill="${night?'#fff':'#ffd98a'}"/><path d="M0 130V92Q50 60 90 88T160 80V130Z" fill="${night?'#171a3a':'#7fb08c'}"/><path d="M52 88V66L68 54L84 66V88Z" fill="#fff"/><rect x="62" y="70" width="11" height="11" fill="${night?'#ffd98a':'#8fa3c8'}"/>`;
  const transitions={
    moment:['Moment to moment','Almost nothing changes. Time slows down, and you watch the steam appear.',room+table+kettle(68,82),room+table+kettle(68,82,2)],
    action:['Action to action','One subject does something. You imagine the pouring between lifting and filling.',room+table+cup(112,86)+`<g transform="rotate(-8 60 46)">${kettle(56,48,1)}</g>`,room+table+cup(112,86)+`<g transform="rotate(32 60 40)">${kettle(52,40)}</g><path d="M97 53Q108 58 109 74" fill="none" stroke="#6aa3d8" stroke-width="5" stroke-linecap="round"/>`],
    subject:['Subject to subject','The scene is the same, but attention moves. You connect the whistle with the cat.',room+table+kettle(66,82,3),room+table+cat(80,84,.85)+'<g stroke="#b9520b" stroke-width="4" stroke-linecap="round"><path d="M80 14V4M106 22L114 13M54 22L46 13"/></g>'],
    scene:['Scene to scene','Time or place jumps. A caption often helps you across.',hillside(false),hillside(true)+'<rect x="8" y="8" width="80" height="20" fill="#fff4d6"/><text x="14" y="22" font-size="11" fill="#232638">Hours later…</text>'],
    aspect:['Aspect to aspect','No time needs to pass. Each panel is another part of the same quiet kitchen.',room+'<rect x="36" y="14" width="88" height="84" fill="#a9c6ea"/><path d="M80 14V98M36 56H124" stroke="#fff" stroke-width="6"/><path d="M52 24l-4 12M70 30l-4 12M98 22l-4 12M112 70l-4 12M62 68l-4 12" stroke="#5f86bd" stroke-width="3" stroke-linecap="round"/>',room+table+cup(80,76,1.7)],
    non:['Non sequitur','No obvious link. You will probably try to invent one anyway.',room+table+kettle(68,82,1),'<rect width="160" height="130" fill="#ffd98a"/><g transform="translate(80 66)" fill="#b9520b"><ellipse rx="44" ry="26"/><path d="M38 0L68-22V22Z"/><circle cx="-24" cy="-6" r="5" fill="#fff"/></g>']
  };
  demos['panel-transitions']=root=>{
    const settings={type:'moment'};let answer=false;
    root.innerHTML=frame({title:'What happened in the gap?',lead:'Look at the two panels and answer for yourself before you reveal the note.',
      controls:segments('type','Transition',Object.entries(transitions).map(([id,[name]])=>[id,name]),'moment'),
      body:'<div class="transition-stage"></div><div class="transition-note"><button type="button" class="demo-action" data-gap aria-expanded="false" aria-controls="gap-note">What filled the gap?</button><p id="gap-note" hidden></p></div>',
      foot:'Transition names: Scott McCloud, Understanding Comics (1993). Original drawings.'});
    const button=root.querySelector('[data-gap]'),note=root.querySelector('#gap-note');
    const show=()=>{button.setAttribute('aria-expanded',String(answer));note.hidden=!answer;};
    button.addEventListener('click',()=>{answer=!answer;show();});
    bind(root,settings,()=>{
      const [name,text,a,b]=transitions[settings.type];answer=false;show();note.textContent=text;
      root.querySelector('.transition-stage').innerHTML=[a,b].map((body,i)=>`<svg viewBox="0 0 160 130" role="img" aria-label="${name}, panel ${i+1} of 2">${body}<rect x="1.5" y="1.5" width="157" height="127" fill="none" stroke="#232638" stroke-width="3"/></svg>`).join('<span class="gutter-mark" aria-hidden="true">?</span>');
    });
  };

  demos['comic-lettering']=root=>{
    const voices={speech:['Speech','A smooth outline and a tail: an ordinary speaking voice.'],whisper:['Whisper','A dashed outline and small letters lower the volume.'],shout:['Shout','Spikes and heavy letters raise it.'],thought:['Thought','A cloud with bubbles: only the reader can hear it.'],caption:['Caption','A box with no tail: a narrator, or a time and place.'],effect:['Sound effect','No container at all. The word becomes part of the drawing.']};
    const settings={voice:'speech',speaker:'left'};
    root.innerHTML=frame({title:'Same words, another voice.',lead:'Type a short line, then change who says it and how.',
      controls:segments('voice','Voice',Object.entries(voices).map(([id,[name]])=>[id,name]),'speech')+segments('speaker','Speaker',[['left','Cat'],['right','Bird']],'left')+'<label class="pattern-text">Words<input type="text" maxlength="28" value="Did you hear that?" data-line></label>',
      body:'<div class="letter-stage"></div><p class="pattern-reading" data-reading aria-live="polite"></p>',
      foot:'Original drawing. Text stays in this page and is not saved.'});
    const input=root.querySelector('[data-line]');
    function show(){
      const v=settings.voice,left=settings.speaker==='left',line=input.value.trim()||'…';
      const words=line.split(/\s+/),rows=[''];words.forEach(word=>{if((rows.at(-1)+' '+word).trim().length>15&&rows.at(-1))rows.push(word);else rows[rows.length-1]=(rows.at(-1)+' '+word).trim();});
      const cx=v==='caption'?92:left?150:210,cy=62,longest=Math.max(...rows.map(r=>r.length)),size=v==='effect'?Math.min(44,330/Math.max(longest,6)*1.15):v==='shout'?18:v==='whisper'?12:15;
      const w=Math.min(270,Math.max(96,longest*size*.62+44)),h=rows.length*size*1.3+30,x=Math.max(8,Math.min(352-w,cx-w/2)),mid=x+w/2,tipX=left?92:268,edge=Math.max(x+24,Math.min(x+w-24,tipX+(left?18:-18)));
      const ink='fill="#fff" stroke="#232638" stroke-width="3" stroke-linejoin="round"';
      const oval=`M${edge-10} ${cy+h/2-3}L${tipX} 142L${edge+10} ${cy+h/2-3}`;
      let shape='';
      if(v==='speech'||v==='whisper')shape=`<rect x="${x}" y="${cy-h/2}" width="${w}" height="${h}" rx="${h/2.2}" ${ink} ${v==='whisper'?'stroke-dasharray="6 6"':''}/><path d="${oval}" ${ink} ${v==='whisper'?'stroke-dasharray="6 6"':''}/><rect x="${edge-8.4}" y="${cy+h/2-8}" width="16.8" height="7" fill="#fff"/>`;
      if(v==='shout'){const n=22,points=Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,r=i%2?.96:1.2;return [mid+Math.cos(a)*w/2*r*.94,cy+Math.sin(a)*(h/2+8)*r].map(k=>k.toFixed(1)).join(',');});shape=`<path d="${oval}" ${ink}/><polygon points="${points.join(' ')}" ${ink}/>`;}
      if(v==='thought'){const n=11;const dots=Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return [mid+Math.cos(a)*(w/2-12),cy+Math.sin(a)*(h/2-6)];});shape=`<g ${ink}>${dots.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="19"/>`).join('')}</g><g fill="#fff">${dots.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="17.5"/>`).join('')}<ellipse cx="${mid}" cy="${cy}" rx="${w/2-8}" ry="${h/2-2}"/></g><circle cx="${(edge+tipX)/2}" cy="${cy+h/2+26}" r="7" ${ink}/><circle cx="${tipX}" cy="${cy+h/2+42}" r="4" ${ink}/>`;}
      if(v==='caption')shape=`<rect x="10" y="10" width="${w}" height="${h}" fill="#fff4d6" stroke="#232638" stroke-width="3"/>`;
      const tx=v==='caption'?10+w/2:mid,ty=v==='caption'?10+h/2:cy;
      const style={whisper:'font-style="italic" fill="#5b6178"',shout:'font-weight="900" fill="#232638"',effect:'font-weight="900" fill="#ffd98a" stroke="#b9520b" stroke-width="7" paint-order="stroke" stroke-linejoin="round" letter-spacing="1"',thought:'font-style="italic" fill="#232638"'}[v]||'fill="#232638"';
      const upper=v==='shout'||v==='effect';
      const safe=text=>text.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
      const svg=root.querySelector('.letter-stage');
      svg.innerHTML=`<svg viewBox="0 0 360 230" role="img"><rect width="360" height="230" fill="#cfd6f4"/><path d="M0 196H360V230H0Z" fill="#8a90cf"/>${cat(86,190,.95)}<g transform="translate(276 182)"><ellipse rx="25" ry="20" fill="#b9520b"/><circle cx="-14" cy="-19" r="14" fill="#b9520b"/><path d="M-27-20L-40-15L-26-11Z" fill="#ffd98a"/><circle cx="-17" cy="-22" r="2.6" fill="#fff"/><path d="M-6 18V30M7 18V30" stroke="#232638" stroke-width="3"/><path d="M20-6L44-16L30 6Z" fill="#8f3e06"/></g>${shape}<g ${v==='effect'?`transform="rotate(-7 ${tx} ${ty})"`:''} font-size="${size}" text-anchor="middle" ${style} font-family="'Comic Neue','Comic Sans MS','Chalkboard SE',cursive,sans-serif">${rows.map((row,i)=>`<text x="${tx}" y="${ty+(i-(rows.length-1)/2)*size*1.25+size*.34}">${safe(upper?row.toUpperCase():row)}</text>`).join('')}</g></svg>`;
      const who=left?'Cat':'Bird';
      svg.firstChild.setAttribute('aria-label',v==='caption'?`Caption: ${line}`:v==='effect'?`Sound effect: ${line}`:`${who} ${ {speech:'says',whisper:'whispers',shout:'shouts',thought:'thinks'}[v]}: ${line}`);
      root.querySelector('[data-reading]').innerHTML=`<strong>${voices[v][0]}.</strong> ${voices[v][1]}`;
    }
    input.addEventListener('input',show);bind(root,settings,show);
  };
})();
