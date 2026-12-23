/* Original drawings shared by playbook-demos.js and reflective-demos.js: people, washing machines, baskets, notes. Every function returns SVG markup.
   A person stands with their feet at 0,0 and is about 145 units tall. Other objects start at their top-left corner. */
window.DesignpediaSceneArt=(() => {
  const INK='#232638',BLUE='#3438a7',RUST='#b9520b',SAND='#ffd98a',PALE='#dfe3fa',MINT='#a9d5c5',GREY='#9aa1bd';
  const at=(x,y,scale,body)=>`<g transform="translate(${x} ${y})${scale===1?'':` scale(${Array.isArray(scale)?scale.join(' '):scale})`}">${body}</g>`;
  const path=(d,stroke=INK,width=2.5,fill='none',extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const box=(x,y,w,h,fill='#fff',stroke=INK,width=2.5,r=3,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
  const dot=(x,y,r,fill=INK,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const text=(x,y,content,{size=15,fill=INK,anchor='middle',weight=600}={})=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${content}</text>`;
  const times=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('');
  const picture=(w,h,label,body,cls='')=>`<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;

  const cast={
    sam:{shirt:RUST,trousers:'#39405f',skin:'#d99a6c',hair:'#2a2433',style:'short'},
    iris:{shirt:'#6b8f82',trousers:'#5d5470',skin:'#f4d2b5',hair:'#c9cbd8',style:'bun'},
    noor:{shirt:BLUE,trousers:'#39405f',skin:'#c98d63',hair:'#33203f',style:'long'},
    olav:{shirt:'#e3a83c',trousers:'#4a5270',skin:'#f0c7a8',hair:'#a04c22',style:'beard'},
    maja:{shirt:'#8a5aa8',trousers:'#39405f',skin:'#c98d63',hair:'#33203f',style:'long'},
    leo:{shirt:'#5aa08c',trousers:'#5d5470',skin:'#f0c7a8',hair:'#2a2433',style:'short'},
    supplier:{shirt:'#7c86ad',trousers:'#2f3550',skin:'#8a5a3c',hair:'#20201f',style:'short'},
    child:{shirt:'#7fb7a6',trousers:'#4a5270',skin:'#8a5a3c',hair:'#20201f',style:'curls'}
  };
  const arms={down:[[-19,-62],[19,-62]],hold:[[24,-78],[30,-72]],up:[[-19,-62],[27,-136]],point:[[-19,-62],[42,-106]],hips:[[-9,-68],[9,-68]],reach:[[30,-98],[38,-90]],think:[[-14,-70],[9,-112]]};
  function person(name,{pose='down',legs='stand',mood='calm'}={}){
    const p=cast[name],limb=(to,side)=>{const [x,y]=to,elbow=[(side*14+x)/2+side*(pose==='hips'?16:pose==='down'?4:2),(-98+y)/2+(pose==='down'||pose==='hips'?0:10)];return path(`M${side*13} -98Q${elbow[0]} ${elbow[1]} ${x} ${y}`,p.shirt,9)+dot(x,y,5,p.skin);};
    const leg={stand:'M-7 -54V-5M7 -54V-5',walk:'M-4 -54L-18 -6M4 -54L16 -28L20 -6',sit:'M-5 -54H22V-6M5 -52H34V-6'}[legs];
    const shoe={stand:'M-9 -4H0M7 -4H16',walk:'M-20 -4H-10M19 -4H29',sit:'M22 -4H31M34 -4H43'}[legs];
    const hair={
      short:`<path d="M-17 -127Q-19 -148 0 -147T17 -127Q12 -138 -2 -138T-17 -127Z" fill="${p.hair}"/>`,
      bun:`<circle cx="-3" cy="-150" r="7" fill="${p.hair}"/><path d="M-17 -125Q-19 -147 0 -147T17 -125Q10 -139 0 -138T-17 -125Z" fill="${p.hair}"/>`,
      long:`<path d="M-17 -127Q-19 -148 0 -147T17 -127Q12 -139 -2 -138Q-13 -130 -13 -102Q-22 -104 -17 -127Z" fill="${p.hair}"/>`,
      beard:`<path d="M-17 -127Q-19 -148 0 -147T17 -127Q12 -138 -2 -138T-17 -127ZM-15 -122Q-14 -106 0 -106T15 -122Q8 -114 0 -115T-15 -122Z" fill="${p.hair}"/>`,
      curls:`<g fill="${p.hair}"><circle cx="-12" cy="-138" r="8"/><circle cx="0" cy="-143" r="9"/><circle cx="12" cy="-138" r="8"/></g>`
    }[p.style];
    const mouth={calm:'M-4 -120Q1 -117 6 -120',happy:'M-5 -122Q1 -114 7 -122',tired:'M-4 -118Q1 -121 6 -118',surprised:'M0 -121V-118'}[mood];
    return path(leg,p.trousers,11)+path(shoe,INK,8)+(pose==='hold'||pose==='reach'?limb(arms[pose][0],-1):'')+`<path d="M-16 -100Q-14 -110 0 -110T16 -100L17 -52Q0 -48 -17 -52Z" fill="${p.shirt}"/><rect x="-5" y="-116" width="10" height="10" fill="${p.skin}"/><circle cx="0" cy="-128" r="16" fill="${p.skin}"/>${hair}`
      +dot(-4,-128,1.9)+dot(8,-128,1.9)+(mood==='tired'?path('M-8 -132H-1M4 -132H11',INK,1.5):'')+path(mouth,p.style==='beard'?'#fff':INK,1.8)+(pose==='hold'||pose==='reach'?'':limb(arms[pose][0],-1))+limb(arms[pose][1],1);
  }
  const lamp=(x,y,on,r=7)=>dot(x,y,r,on?'#3f9d74':'#fff',`stroke="${INK}" stroke-width="2"`)+(on?path(`M${x-r-9} ${y}h4M${x+r+5} ${y}h4M${x} ${y-r-9}v4`,'#3f9d74',2):'');
  /* 74 x 92 */
  const machine=({busy=false,note=false}={})=>box(0,0,74,92,'#fff')+path('M0 19H74',INK,2)+box(7,6,20,7,PALE,INK,1.5,2)+dot(62,10,4)+dot(37,56,25,'#fff',`stroke="${INK}" stroke-width="2.5"`)+(busy?`<path d="M14 60Q26 50 37 58T60 60A23 23 0 0 1 14.500 60Z" fill="#8fa8e8"/><path d="M24 64Q30 52 40 66T54 58" fill="none" stroke="${RUST}" stroke-width="6" stroke-linecap="round"/>`:dot(37,56,18,PALE))+(note?`<g transform="rotate(-6 54 34)">${box(40,24,28,22,SAND,INK,1.5,0)}${path('M45 31H62M45 38H57',INK,1.5)}</g>`:'');
  /* 64 x 44, clothes rise above */
  const basket=({full=true,fill=SAND}={})=>(full?`<path d="M5 6Q8 -12 22 -7Q32 -20 44 -8Q58 -11 59 6Z" fill="#c4c9f0" stroke="${INK}" stroke-width="2.5"/><path d="M22 -7Q24 0 20 6M44 -8Q40 -2 43 6" fill="none" stroke="${INK}" stroke-width="2"/><path d="M8 0Q14 -8 21 -4L20 6H5Z" fill="${RUST}"/>`:'')+`<path d="M0 4H64L56 44H8Z" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`+path('M3 17H61M6 30H58M20 5L23 43M44 5L41 43',INK,1.4);
  const note=(x,y,label,{w=92,h=44,fill=SAND,size=13,dash=false,turn=0}={})=>{const lines=label.split('|');return `<g transform="translate(${x} ${y}) rotate(${turn})">${box(0,0,w,h,fill,INK,dash?1.8:1.5,2,dash?'stroke-dasharray="5 4"':'')}${lines.map((line,i)=>text(w/2,h/2+size*.36+(i-(lines.length-1)/2)*size*1.25,line,{size})).join('')}</g>`;};
  const stairs=(n,w,h)=>{let d='M0 0';for(let i=0;i<n;i++)d+=`h${w}v${h}`;return path(`${d}V${n*h}H0Z`,INK,2.5,'#cfd4ec');};
  const plant=()=>`<path d="M-11 -20H11L8 0H-8Z" fill="${RUST}"/>`+path('M0 -20V-46M0 -30Q-18 -32 -20 -48Q-2 -46 0 -30M0 -36Q16 -38 20 -56Q2 -54 0 -36','#3f7d62',2.5,MINT);
  const arrow=(d,color=INK,width=3,id='a')=>path(d,color,width,'none',`marker-end="url(#arrow-${id})"`);
  const arrowhead=(id='a',color=INK)=>`<defs><marker id="arrow-${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${color}"/></marker></defs>`;
  return {INK,BLUE,RUST,SAND,PALE,MINT,GREY,at,path,box,dot,text,times,picture,person,lamp,machine,basket,note,stairs,plant,arrow,arrowhead};
})();
