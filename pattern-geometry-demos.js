/* Demonstrations for pattern-geometry-content.js. Every drawing is original and computed here; nothing is copied from the book. */
(() => {
  const {demos,sketches,frame,segments,range,bind}=window.DesignpediaPatternDemos;
  const INK='#232638',BLUE='#3438a7',RUST='#b9520b',ORANGE='#f3a45c',SAND='#ffd98a',PALE='#dfe3fa',GREEN='#3f7d62';
  const f=n=>Number(n.toFixed(2)),rad=d=>d*Math.PI/180;
  const times=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('');
  const picture=(w,h,label,body,cls='')=>`<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const reading='<p class="pattern-reading" data-reading aria-live="polite"></p>';
  const stage=(extra='')=>`<div class="geometry-stage" data-stage ${extra}></div>${reading}`;
  const say=(root,name,text)=>{root.querySelector('[data-reading]').innerHTML=`<strong>${name}.</strong> ${text}`;};
  const draw=(root,svg)=>{root.querySelector('[data-stage]').innerHTML=svg;};
  const line=(a,b,attrs='')=>`<path d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}" ${attrs}/>`;
  const poly=(points,attrs='')=>`<path d="M${points.map(p=>p.map(f).join(' ')).join('L')}Z" ${attrs}/>`;
  /* Shows only the slider that belongs to the current choice. */
  const showRange=(root,key,on)=>{root.querySelector(`[data-range="${key}"]`).closest('label').hidden=!on;};

  /* 1. Symmetry. The leaf points up from its stem at 0,0 and has a berry on one side, so left and right differ. */
  const leaf=(fill=BLUE,berry=ORANGE)=>`<path d="M0 0Q-2 -14 0 -24" fill="none" stroke="${fill}" stroke-width="3.5" stroke-linecap="round"/><path d="M0 -16C-26 -30 -22 -60 4 -78C22 -56 20 -30 0 -16Z" fill="${fill}"/><path d="M0 -20Q-3 -44 3 -66" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M0 -8Q12 -8 17 -15" fill="none" stroke="${fill}" stroke-width="2.5"/><circle cx="20" cy="-19" r="6.5" fill="${berry}"/>`;
  const at=(x,y,transform,body)=>`<g transform="translate(${f(x)} ${f(y)}) ${transform}">${body}</g>`;
  const axis=(a,b)=>line(a,b,`stroke="${RUST}" stroke-width="2" stroke-dasharray="7 6"`);
  const rules={
    slide:['Slide','The leaf only moves. Every berry stays on the same side, and the row reads as a steady beat.',()=>times(5,i=>at(80+i*100,170,'scale(1.2)',leaf()))+axis([60,196],[500,196])],
    turn:['Turn','Copies are placed around a centre. There is no mirror line, so the ring seems to spin.',n=>times(n,i=>at(280,145,`rotate(${f(i*360/n)}) translate(0 -26) scale(1.1)`,leaf()))+`<circle cx="280" cy="145" r="5" fill="${RUST}"/>`],
    mirror:['Mirror','One leaf is the reflection of the other. The axis is easy to find, and the pair feels still and formal.',()=>at(222,236,'rotate(8) scale(2.3)',leaf())+at(338,236,'scale(-1 1) rotate(8) scale(2.3)',leaf(BLUE))+axis([280,20],[280,270])],
    both:['Turn and mirror','Every arm is a mirrored pair, so the figure has a centre and axes. Rosettes and snowflakes work like this.',n=>times(n,i=>[1,-1].map(s=>at(280,145,`rotate(${f(i*360/n)}) scale(${s} 1) rotate(${f(90/n)}) translate(0 -30) scale(${f(Math.min(1.05,5.6/n))} 1.05)`,leaf(s>0?BLUE:'#6a6fce'))).join(''))+`<circle cx="280" cy="145" r="5" fill="${RUST}"/>`],
    glide:['Glide','Mirror the leaf, then slide it on. Footprints follow this rule, and so do many borders and stems.',()=>`<path d="M40 145H520" stroke="${GREEN}" stroke-width="4"/>`+times(6,i=>at(80+i*78,145,`scale(1 ${i%2?-1:1}) rotate(24) scale(1.15)`,leaf()))+axis([40,145],[520,145])],
    grow:['Grow','Each copy is turned and enlarged by the same amount. The result suggests growth and has no natural end.',()=>times(13,i=>at(268,158,`rotate(${i*42}) translate(0 ${f(-6*1.17**i)}) scale(${f(.16*1.17**i)})`,leaf(['#3438a7','#4a4fc0','#6a6fce'][i%3])))]
  };
  demos['symmetry-types']=root=>{
    const settings={rule:'turn',count:6};
    root.innerHTML=frame({title:'One leaf, six rules.',lead:'The leaf is lopsided on purpose. Watch where the berry goes.',
      controls:segments('rule','Rule',Object.entries(rules).map(([id,[name]])=>[id,name]),'turn')+range('count','Copies around the centre',2,12,6),
      body:stage(),foot:'Original drawing. Dashed lines and dots mark what stays fixed.'});
    bind(root,settings,()=>{const [name,text,art]=rules[settings.rule];showRange(root,'count',['turn','both'].includes(settings.rule));draw(root,picture(560,290,`${name}: a leaf repeated`,art(settings.count)));say(root,name,text);});
  };

  /* 2. Repeats. A tile is 100 by 100 and may draw over its own edge. */
  const flower=(x,y,s,fill)=>`<g transform="translate(${x} ${y}) scale(${s})">${times(6,i=>`<ellipse cx="0" cy="-11" rx="6" ry="9" fill="${fill}" transform="rotate(${i*60})"/>`)}<circle r="5.5" fill="${SAND}"/></g>`;
  const smallLeaf=(x,y,a,fill=GREEN)=>`<path d="M0 0C-9 -8 -8 -20 0 -28C8 -20 9 -8 0 0Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${a})"/>`;
  const tiles={
    inside:`<path d="M28 88C28 60 62 66 62 36" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/>${smallLeaf(30,72,-60)}${smallLeaf(48,62,55)}${smallLeaf(61,46,-70)}${flower(62,30,1.25,BLUE)}${flower(27,28,.6,RUST)}`,
    across:`<path d="M-8 96C30 88 24 54 56 50S86 14 112 4" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/>${smallLeaf(14,86,-20)}${smallLeaf(30,68,95)}${smallLeaf(62,48,-10)}${smallLeaf(82,30,120)}${smallLeaf(100,10,30)}${flower(40,22,1.15,BLUE)}${flower(80,80,.8,RUST)}${flower(2,50,.7,RUST)}`
  };
  const lays={
    block:['Block','Tiles sit in plain rows and columns. This is the easiest repeat to make and the easiest one to notice.',(c,r)=>[c*100,r*100,1]],
    brick:['Brick','Every second row moves half a tile sideways, like a wall. Vertical lines are broken, but rows still show.',(c,r)=>[c*100+(r%2?50:0),r*100,1]],
    drop:['Half drop','Every second column moves half a tile down. The eye travels diagonally and has trouble finding the box.',(c,r)=>[c*100,r*100+(c%2?50:0),1]],
    turnover:['Turnover','Every second tile is a mirror image. The pattern becomes twice as wide, and a strong upright axis appears.',(c,r)=>[c*100,r*100,c%2?-1:1]],
    glide:['Turnover and drop','Mirrored columns also move half a tile down. Leaves alternate from side to side, as they do on many stems.',(c,r)=>[c*100,r*100+(c%2?50:0),c%2?-1:1]]
  };
  function repeat(lay,tile,edges,cols=7,rows=4){
    let art='',boxes='';
    for(let c=-1;c<cols;c++)for(let r=-1;r<=rows;r++){const [x,y,s]=lays[lay][2](c+2,r+2),X=x-200,Y=y-200;
      art+=`<g transform="translate(${s<0?X+100:X} ${Y}) scale(${s} 1)">${tiles[tile]}</g>`;boxes+=`<rect x="${X}" y="${Y}" width="100" height="100"/>`;}
    return `<rect width="600" height="300" fill="#fff8ec"/>${art}${edges?`<g fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="6 5">${boxes}</g>`:''}`;
  }
  demos['repeat-patterns']=root=>{
    const settings={lay:'block',tile:'inside',edges:'off'};
    root.innerHTML=frame({title:'Can you find the box?',lead:'Look for the printed rectangle first. Then show the tile edges to check.',
      controls:segments('lay','Repeat',Object.entries(lays).map(([id,[name]])=>[id,name]),'block')+segments('tile','Drawing',[['inside','Stays inside the tile'],['across','Crosses the edge']],'inside')+segments('edges','Tile edges',[['off','Hidden'],['on','Shown']],'off'),
      body:stage(),foot:'Original pattern. Every version uses a single tile.'});
    bind(root,settings,()=>{const [name,text]=lays[settings.lay];draw(root,picture(600,300,`Floral pattern in a ${name.toLowerCase()} repeat`,repeat(settings.lay,settings.tile,settings.edges==='on')));
      say(root,name,text+(settings.tile==='across'?' Stems that run over the edge hide the joins.':' Because nothing touches the edge, empty channels run between the tiles.'));});
  };

  /* 3. Scatter. plan[row] is the filled column in that row. */
  const plans={column:['Two columns',[1,4,1,4,1,4]],diagonal:['Diagonal steps',[0,1,2,3,4,5]],scatter:['One per row and column',[0,3,1,5,2,4]]};
  const turns=[12,-48,95,150,-110,58];
  function scatter(plan,repeats,grid,cell=20){
    let art='';const size=cell*6;
    for(let a=0;a<repeats[0];a++)for(let b=0;b<repeats[1];b++)plan.forEach((c,r)=>{art+=`<g transform="translate(${f(a*size+(c+.5)*cell)} ${f(b*size+(r+.5)*cell)}) rotate(${turns[r]}) scale(${cell/27})"><g transform="translate(0 13)">${smallLeaf(0,0,0,r%3===1?RUST:BLUE)}<path d="M0 3V-18" stroke="#fff8ec" stroke-width="1.6"/></g></g>`;});
    const w=size*repeats[0],h=size*repeats[1];
    return `<rect width="${w}" height="${h}" fill="#fff8ec"/>${art}${grid?`<path d="${times(repeats[0]-1,i=>`M${(i+1)*size} 0V${h}`)}${times(repeats[1]-1,i=>`M0 ${(i+1)*size}H${w}`)}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 5"/>`:''}`;
  }
  function judge(plan){
    const doubles=6-new Set(plan).size,step=n=>plan.filter((c,r)=>(plan[(r+1)%6]-c+6)%6===n).length,run=Math.max(step(1),step(5));
    if(doubles)return ['Upright stripes',`${doubles===1?'One column is':doubles+' columns are'} empty, because other columns hold more than one leaf. They line up when the tile repeats.`];
    if(run>=3)return ['Diagonal stripes','Every column is used once, but the leaves step sideways by one square at a time and draw a slanting line.'];
    return ['Even scatter','Every row and every column holds one leaf, and no long diagonal forms. The tile is hard to spot.'];
  }
  demos['stripe-free-scatter']=root=>{
    const settings={plan:'column',edges:'off'};let plan=[...plans.column[1]];
    root.innerHTML=frame({title:'Six leaves, no stripes.',lead:'Click a square to move the leaf in that row. The wall on the right repeats your tile.',
      controls:segments('plan','Start from',Object.entries(plans).map(([id,[name]])=>[id,name]),'column')+segments('edges','Tile edges',[['off','Hidden'],['on','Shown']],'off'),
      body:`<div class="scatter-stage"><div class="scatter-grid" role="group" aria-label="One tile, six rows of six squares">${times(36,i=>`<button type="button" data-cell="${i}" aria-label="Row ${Math.floor(i/6)+1}, column ${i%6+1}"></button>`)}</div><div data-stage></div></div>${reading}`,foot:'Original demo of the grid method described in Designa, p. 150. The diagonal check is ours.'});
    const paint=()=>{
      root.querySelectorAll('[data-cell]').forEach((el,i)=>{const on=plan[Math.floor(i/6)]===i%6;el.setAttribute('aria-pressed',String(on));el.innerHTML=on?`<svg viewBox="-20 -20 40 40" aria-hidden="true"><g transform="rotate(${turns[Math.floor(i/6)]}) translate(0 14)">${smallLeaf(0,0,0,Math.floor(i/6)%3===1?RUST:BLUE)}</g></svg>`:'';});
      draw(root,picture(480,360,'The tile repeated four times across and three times down',scatter(plan,[4,3],settings.edges==='on')));say(root,...judge(plan));
    };
    root.querySelectorAll('[data-cell]').forEach((el,i)=>el.addEventListener('click',()=>{plan[Math.floor(i/6)]=i%6;root.querySelectorAll('[data-set="plan"]').forEach(b=>b.setAttribute('aria-pressed','false'));paint();}));
    bind(root,settings,changed=>{if(changed==='plan')plan=[...plans[settings.plan][1]];paint();});
  };

  /* 4. Star patterns: polygons in contact. Each polygon is [centre x, centre y, sides, first corner angle, edge length]. */
  const cornerRadius=(n,edge)=>edge/2/Math.sin(Math.PI/n);
  const corners=([x,y,n,a,edge])=>Array.from({length:n},(_,i)=>{const t=rad(a+i*360/n),R=cornerRadius(n,edge);return [x+R*Math.cos(t),y+R*Math.sin(t)];});
  const tilings={
    hex:['Hexagons','six-pointed stars',(w,h)=>{const e=46,dx=e*Math.sqrt(3),out=[];for(let r=-1;r*e*1.5<h+e;r++)for(let c=-1;c*dx<w+dx;c++)out.push([c*dx+(r%2?dx/2:0),r*e*1.5,6,30,e]);return out;}],
    square:['Squares','four-pointed stars',(w,h)=>{const e=62,out=[];for(let r=0;r*e<h+e;r++)for(let c=0;c*e<w+e;c++)out.push([c*e,r*e,4,45,e]);return out;}],
    octagon:['Octagons & squares','eight-pointed stars with small four-pointed stars between them',(w,h)=>{const e=44,s=e*(1+Math.SQRT2),out=[];for(let r=0;(r-1)*s<h;r++)for(let c=0;(c-1)*s<w;c++){out.push([c*s,r*s,8,22.5,e]);out.push([(c+.5)*s,(r+.5)*s,4,0,e]);}return out;}],
    twelve:['Twelve-sided shapes & triangles','twelve-pointed stars with triangles between them',(w,h)=>{const e=36,s=e*(2+Math.sqrt(3)),dy=s*Math.sqrt(3)/2,out=[];for(let r=-1;(r-1)*dy<h;r++)for(let c=-1;(c-1)*s<w;c++){const x=c*s+(r%2?s/2:0),y=r*dy;out.push([x,y,12,15,e]);out.push([x+s/2,y+s/(2*Math.sqrt(3)),3,30+60,e]);out.push([x,y+s/Math.sqrt(3),3,30,e]);}return out;}]
  };
  function star(shape,angle){
    const [x,y,n,a,edge]=shape,h=edge/2,r=h/Math.tan(Math.PI/n),R=cornerRadius(n,edge),t=1/(Math.cos(rad(angle))/h+Math.sin(rad(angle))/r);
    const inner=Math.hypot(t*Math.cos(rad(angle)),r-t*Math.sin(rad(angle))),points=[];
    for(let i=0;i<n;i++){const c=rad(a+i*360/n),m=rad(a+(i+.5)*360/n);points.push([x+Math.min(inner,R)*Math.cos(c),y+Math.min(inner,R)*Math.sin(c)],[x+r*Math.cos(m),y+r*Math.sin(m)]);}
    return points;
  }
  function starField(id,angle,view,w=560,h=300){
    const shapes=tilings[id][2](w,h),main=Math.max(...shapes.map(s=>s[2])),bands=view==='bands';
    const body=shapes.map(s=>poly(star(s,angle),`fill="${bands?'none':s[2]===main?BLUE:ORANGE}" stroke="${bands?INK:'#fff8ec'}" stroke-width="${bands?9:2.5}" stroke-linejoin="round"`)).join('');
    const top=bands?shapes.map(s=>poly(star(s,angle),`fill="none" stroke="${SAND}" stroke-width="5" stroke-linejoin="round"`)).join(''):'';
    const grid=view==='grid'?shapes.map(s=>poly(corners(s),`fill="none" stroke="${RUST}" stroke-width="2"`)).join(''):'';
    return `<rect width="${w}" height="${h}" fill="${bands?'#2f6f73':'#fff0cf'}"/>${view==='grid'?`<g opacity=".55">${body}</g>`:body}${top}${grid}`;
  }
  demos['star-patterns']=root=>{
    const settings={grid:'hex',angle:60,view:'filled'};
    root.innerHTML=frame({title:'One angle, a family of stars.',lead:'Move the slider, then show the hidden grid to see what never moves.',
      controls:segments('grid','Hidden grid',Object.entries(tilings).map(([id,[name]])=>[id,name]),'hex')+segments('view','Show',[['filled','Filled stars'],['bands','Bands'],['grid','Hidden grid']],'filled')+range('angle','Angle at each edge',25,75,60,'°'),
      body:stage(),foot:'Original drawing, computed with the polygons-in-contact method.'});
    bind(root,settings,()=>{const [name,stars]=tilings[settings.grid];draw(root,picture(560,300,`${name} filled with ${stars}, at ${settings.angle} degrees`,starField(settings.grid,settings.angle,settings.view)));
      say(root,name+', '+settings.angle+'°',`This grid gives ${stars}. ${settings.angle<42?'At a low angle the lines stay close to the edges, so the stars are wide and blunt.':settings.angle<62?'At a middle angle, stars and gaps have similar weight.':'At a steep angle the lines dive towards the centre, so the stars become thin and sharp.'} The tips always touch at the middle of an edge.`);});
  };

  /* 5. Knotwork. Crossing points have x+y odd. A break is '|' or '-'; the outer edge is always a break. */
  const keyOf=(x,y)=>x+','+y;
  function knot(p,q,breaks,U,colours,pad=14){
    const kind=(x,y)=>x===0||x===2*p?'|':y===0||y===2*q?'-':breaks[keyOf(x,y)]||'x';
    const P=(x,y)=>[pad+x*U,pad+y*U],segs=[],ends={};
    for(let x=0;x<2*p;x++)for(let y=0;y<2*q;y++){const pair=(x+y)%2?[[x,y],[x+1,y+1]]:[[x+1,y],[x,y+1]];pair.forEach(c=>{(ends[keyOf(...c)]??=[]).push([segs.length,x+.5-c[0],y+.5-c[1]]);});segs.push(pair);}
    const parent=segs.map((_,i)=>i),find=i=>parent[i]===i?i:(parent[i]=find(parent[i]));
    for(const [key,list] of Object.entries(ends)){const [x,y]=key.split(',').map(Number),k=kind(x,y);
      for(const a of list)for(const b of list)if(a[0]!==b[0]&&(k==='x'?a[1]===-b[1]&&a[2]===-b[2]:k==='|'?a[1]===b[1]:a[2]===b[2]))parent[find(a[0])]=find(b[0]);}
    const loops=[...new Set(segs.map((_,i)=>find(i)))],shade=i=>colours[loops.indexOf(find(i))%colours.length];
    /* Each strand leaves a crossing on the diagonal and runs alongside a break. */
    const end=([x,y],mx,my)=>{const sx=Math.sign(mx-x),sy=Math.sign(my-y),k=kind(x,y),[X,Y]=P(x,y),g=.3*U,l=.42*U;
      return k==='x'?[[X,Y],[X+sx*l,Y+sy*l]]:k==='|'?[[X+sx*g,Y],[X+sx*g,Y+sy*l]]:[[X,Y+sy*g],[X+sx*l,Y+sy*g]];};
    const paths=segs.map(([a,b])=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,[A,a1]=end(a,mx,my),[B,b1]=end(b,mx,my);return `M${A.map(f)}C${a1.map(f)} ${b1.map(f)} ${B.map(f)}`;});
    const W=.44*U,O=W+Math.max(3,.13*U);let over='';
    for(const [key,list] of Object.entries(ends)){const [x,y]=key.split(',').map(Number);if(kind(x,y)!=='x')continue;
      const s=x%2?1:-1,[X,Y]=P(x,y),d=.36*U,i=list.find(([,dx,dy])=>Math.sign(dx*dy)===s)[0],path=r=>`M${f(X-r)} ${f(Y-r*s)}L${f(X+r)} ${f(Y+r*s)}`;
      over+=`<path d="${path(d)}" stroke="${INK}" stroke-width="${f(O)}"/><path d="${path(d+.02*U)}" stroke="${shade(i)}" stroke-width="${f(W+.6)}"/>`;}
    return {loops:loops.length,w:2*p*U+pad*2,h:2*q*U+pad*2,art:`<g fill="none" stroke-linecap="round"><g stroke="${INK}" stroke-width="${f(O)}">${paths.map(d=>`<path d="${d}"/>`).join('')}</g>${paths.map((d,i)=>`<path d="${d}" stroke="${shade(i)}" stroke-width="${f(W)}"/>`).join('')}</g><g fill="none">${over}</g>`,P};
  }
  const strands=[SAND,'#8fb7e8',ORANGE,'#9fd3b4','#c9a7e0','#f2b8a0'];
  const knots={
    plait:['Plain plait',{}],
    ring:['Ring',{'4,3':'-','6,3':'-','3,2':'|','3,4':'|','7,2':'|','7,4':'|'}],
    chain:['Two halves',{'5,2':'|','5,4':'|','2,3':'-','8,3':'-'}],
    cross:['Four corners',{'5,2':'-','5,4':'-','2,3':'|','8,3':'|','4,3':'|','6,3':'|'}]
  };
  demos.knotwork=root=>{
    const settings={start:'plait',colour:'loops'};let breaks={};
    root.innerHTML=frame({title:'Break a plait, make a knot.',lead:'Click a crossing to turn it into an upright break, then a flat break, then a crossing again.',
      controls:segments('start','Start from',Object.entries(knots).map(([id,[name]])=>[id,name]),'plait')+segments('colour','Colour',[['loops','Each strand'],['one','One colour']],'loops'),
      body:stage(),foot:'Original drawing. Breaks are placed on a five-by-three grid.'});
    const paint=focus=>{
      const k=knot(5,3,breaks,44,settings.colour==='loops'?strands:[SAND]);let hits='';
      for(let x=1;x<10;x++)for(let y=1;y<6;y++)if((x+y)%2){const [X,Y]=k.P(x,y),b=breaks[keyOf(x,y)];hits+=`<g class="knot-hit" role="button" tabindex="0" data-cross="${keyOf(x,y)}" aria-label="Column ${x}, row ${y}: ${b==='|'?'upright break':b==='-'?'flat break':'crossing'}"><circle cx="${X}" cy="${Y}" r="17"/>${b?line(b==='|'?[X,Y-13]:[X-13,Y],b==='|'?[X,Y+13]:[X+13,Y],`stroke="${RUST}" stroke-width="3" stroke-linecap="round"`):''}</g>`;}
      draw(root,`<svg class="knot-art" viewBox="0 0 ${k.w} ${k.h}" role="group" aria-label="Knot with ${k.loops} separate ${k.loops===1?'strand':'strands'}">${k.art}${hits}</svg>`);
      root.querySelectorAll('[data-cross]').forEach(el=>{const go=()=>{const key=el.dataset.cross,next={undefined:'|','|':'-'}[breaks[key]];if(next)breaks[key]=next;else delete breaks[key];paint(key);};
        el.addEventListener('click',go);el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();go();}});});
      if(focus)root.querySelector(`[data-cross="${focus}"]`).focus();
      const count=Object.keys(breaks).length;
      say(root,k.loops===1?'One endless strand':k.loops+' separate strands',`${count?`${count} ${count===1?'break':'breaks'}.`:'No breaks yet.'} ${k.loops===1?'Follow the line from any point and you visit the whole knot before you come back.':'Each colour is a closed loop. Move a break and two loops may join, or one may split.'}`);
    };
    bind(root,settings,changed=>{if(changed!=='colour')breaks={...knots[settings.start][1]};paint();});
  };

  /* 6. Projections. x runs right, y runs away from the viewer, z runs up. */
  const V=[[0,0,0],[4,0,0],[4,6,0],[0,6,0],[0,0,3],[4,0,3],[4,6,3],[0,6,3],[2,0,5],[2,6,5]];
  const on=(corner,u,v)=>(a,b)=>corner.map((c,i)=>c+u[i]*a+v[i]*b);
  const front=on([0,0,0],[1,0,0],[0,0,1]),side=on([4,0,0],[0,1,0],[0,0,1]),panel=(face,a,b,w,h)=>[face(a,b),face(a+w,b),face(a+w,b+h),face(a,b+h)];
  const slope=on([4,0,3],[0,1,0],[-1,0,1]);
  const faces=[
    [[V[0],V[1],V[5],V[8],V[4]],'#f7d9b4',[[panel(front,1.4,0,1.2,1.9),RUST],[panel(front,1.6,3.1,.8,.7),'#8fb7e8']]],
    [[V[1],V[2],V[6],V[5]],'#e9b981',[[panel(side,.8,1.1,1.3,1.1),'#8fb7e8'],[panel(side,3.6,1.1,1.3,1.1),'#8fb7e8']]],
    [[V[5],V[6],V[9],V[8]],BLUE,[[panel(slope,3.7,.7,1,.8),'#8fb7e8']]],
    [[V[4],V[8],V[9],V[7]],'#6a6fce',[]],
    [[V[3],V[0],V[4],V[7]],'#e9b981',[]],
    [[V[2],V[3],V[7],V[9],V[6]],'#f7d9b4',[]]
  ];
  const c30=Math.cos(rad(30)),k45=Math.SQRT1_2;
  function camera(yaw,pitch,distance,target=[2,3,1.8]){
    const cy=Math.cos(rad(yaw)),sy=Math.sin(rad(yaw)),cp=Math.cos(rad(pitch)),sp=Math.sin(rad(pitch));
    const turnTo=([x,y,z])=>{const a=x*cy-y*sy,b=x*sy+y*cy;return [a,b*cp-z*sp,b*sp+z*cp];};
    const map=([x,y,z])=>{const [a,b,c]=turnTo([x-target[0],y-target[1],z-target[2]]),d=distance+b;return [a*distance/d,-c*distance/d];};
    const vanish=dir=>{const [a,b,c]=turnTo(dir);return Math.abs(b)<.01?null:[a/b*distance,-c/b*distance];};
    return {map,vanish};
  }
  const views={
    plan:['Plan','Straight down on the roof. The floor area is true. Height is missing.',{map:([x,y])=>[x,-y]},'floor'],
    front:['Front elevation','Straight on. Width and height are true. You cannot tell how deep the house is.',{map:([x,,z])=>[x,-z]},'none'],
    side:['Side elevation','Seen from the side. Length and height are true, and the front has disappeared.',{map:([,y,z])=>[y,-z]},'none'],
    oblique:['Oblique','The front stays flat and true. Depth is added at a slant and drawn at half length here, because full length looks stretched.',{map:([x,y,z])=>[x+y*.5*k45,-z-y*.5*k45]},'floor'],
    iso:['Isometric','All three directions get equal treatment at 30 degrees from level, and all can be measured. Nothing shrinks with distance.',{map:([x,y,z])=>[(x+y)*c30,-(z+(y-x)*.5)]},'floor'],
    axo:['Axonometric','The floor plan is turned 45 degrees but keeps its true shape, and the heights are pulled straight up.',{map:([x,y,z])=>[(x+y)*k45,-((y-x)*k45+z)]},'floor'],
    one:['One-point perspective','You stand in front. Lines that run away from you all meet at one point on the horizon.',{...camera(0,0,9,[-1.2,3,2.9])},'floor'],
    two:['Two-point perspective','You stand at the corner. Each side runs to its own point on the horizon, and uprights stay upright.',{...camera(-38,0,12)},'floor'],
    three:['Three-point perspective','You look down from above. The uprights now lean towards a third point far below.',{...camera(-38,32,13)},'floor']
  };
  /* Isometric and axonometric views look at the front-right corner, so depth runs up and to the right. */
  function house(id,guides,W=560,H=330){
    const {map,vanish}=views[id][2],floor=views[id][3]==='floor';
    const ground=floor?[-2,-2,8,10]:null,extent=[...V.map(map),...(floor?[[-2,-2,0],[6,-2,0],[6,8,0],[-2,8,0]].map(map):[])];
    const xs=extent.map(p=>p[0]),ys=extent.map(p=>p[1]),s=Math.min((W-90)/(Math.max(...xs)-Math.min(...xs)),(H-60)/(Math.max(...ys)-Math.min(...ys)))*(guides&&vanish?.78:1);
    const ox=W/2-s*(Math.max(...xs)+Math.min(...xs))/2,oy=H/2-s*(Math.max(...ys)+Math.min(...ys))/2,to=p=>{const [a,b]=map(p);return [ox+a*s,oy+b*s];};
    let out='';
    if(ground){for(let i=0;i<=8;i+=2)out+=line(to([i-2,-2,0]),to([i-2,8,0]));for(let i=0;i<=10;i+=2)out+=line(to([-2,i-2,0]),to([6,i-2,0]));out=`<g stroke="#a9b0c9" stroke-width="1.5">${out}</g>`;}
    else out=id==='front'||id==='side'?line([40,to([0,0,0])[1]],[W-40,to([0,0,0])[1]],'stroke="#a9b0c9" stroke-width="2"'):'';
    if(guides){
      if(vanish){for(const [dir,starts] of [[[1,0,0],[V[0],V[4],V[5]]],[[0,1,0],[V[1],V[5],V[8]]],[[0,0,1],[V[0],V[1],V[2]]]]){const v=vanish(dir);if(!v)continue;const end=[ox+v[0]*s,oy+v[1]*s];if(Math.abs(end[0])>2e4||Math.abs(end[1])>2e4)continue;
          out+=starts.map(p=>line(to(p),end,`stroke="${RUST}" stroke-width="1.5" stroke-dasharray="6 5"`)).join('')+`<circle cx="${f(end[0])}" cy="${f(end[1])}" r="6" fill="${RUST}"/>`;}
        const level=vanish([.3,1,0]);out+=line([0,oy+level[1]*s],[W,oy+level[1]*s],`stroke="${GREEN}" stroke-width="2"`);}
    }
    const area=points=>points.reduce((sum,p,i)=>{const n=points[(i+1)%points.length];return sum+p[0]*n[1]-n[0]*p[1];},0);
    for(const [shape,fill,parts] of faces){const flat=shape.map(to);if(area(flat)>-1)continue;
      out+=poly(flat,`fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`)+parts.map(([p,c])=>poly(p.map(to),`fill="${c}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`)).join('');}
    if(guides&&!vanish){const trueEdges={plan:[[V[0],V[1]],[V[1],V[2]]],front:[[V[0],V[1]],[V[1],V[5]]],side:[[V[1],V[2]],[V[2],V[6]]],oblique:[[V[0],V[1]],[V[0],V[4]]],iso:[[V[0],V[1]],[V[1],V[2]],[V[1],V[5]]],axo:[[V[0],V[1]],[V[1],V[2]],[V[1],V[5]]]}[id];
      out+=trueEdges.map(([a,b])=>line(to(a),to(b),`stroke="${RUST}" stroke-width="6" stroke-linecap="round"`)).join('');}
    return out;
  }
  demos['projection-types']=root=>{
    const settings={view:'iso',guides:'off'};
    root.innerHTML=frame({title:'The same house, nine ways.',lead:'Choose a view, then turn on the guides to see what it keeps true or where its lines meet.',
      controls:segments('view','View',Object.entries(views).map(([id,[name]])=>[id,name]),'iso')+segments('guides','Guides',[['off','Hidden'],['on','Shown']],'off'),
      body:stage(),foot:'Original model, 4 wide, 6 deep, and 5 high, drawn by the same code in every view.'});
    bind(root,settings,()=>{const [name,text,{vanish}]=views[settings.view];draw(root,picture(560,330,`${name} of a small house`,house(settings.view,settings.guides==='on')));
      say(root,name,text+(settings.guides==='on'?(vanish?' Dashed lines run to the vanishing points, and the green line is eye level.':' Thick orange edges are drawn at their true length.'):''));});
  };

  /* 7. Depth cues. Three paper trees that never change shape, only their treatment. */
  const cues={overlap:'Overlap',size:'Size',height:'Height on the page',lines:'Meeting lines',shade:'Light and shade',shadow:'Cast shadow',haze:'Haze',blur:'Blur'};
  const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
  const treeShape='M0 -150L34 -98H20L48 -58H28L58 -14H-58L-28 -58H-48L-20 -98H-34Z';
  function trees(set,id='d',W=560,H=300){
    const has=k=>set.has(k),sky='#cfe0f2';
    let out=`<defs><linearGradient id="${id}-shade"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#10142f" stop-opacity=".5"/></linearGradient>${[1,2].map(i=>`<filter id="${id}-blur${i}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${i*1.7}"/></filter>`).join('')}</defs><rect width="${W}" height="${H}" fill="${sky}"/><rect y="150" width="${W}" height="150" fill="#cfd9a8"/>`;
    if(has('haze'))out+=`<defs><linearGradient id="${id}-haze" x2="0" y2="1"><stop offset="0" stop-color="${sky}"/><stop offset="1" stop-color="${sky}" stop-opacity="0"/></linearGradient></defs><rect y="150" width="${W}" height="90" fill="url(#${id}-haze)"/>`;
    out+=has('lines')?`<path d="M190 300L306 150H314L470 300Z" fill="#f1e2c0"/><path d="M328 300L309.5 150H310.5L338 300Z" fill="#c9ad74"/>`:`<path d="M0 262H${W}V284H0Z" fill="#f1e2c0"/>`;
    const order=[2,1,0],spots=has('overlap')?[210,268,322]:[110,280,450];
    order.forEach(i=>{const s=has('size')?[1.18,.72,.42][i]:.85,y=has('height')?[276,216,176][i]:252,x=spots[i],t=has('haze')?[0,.42,.74][i]:0,c=n=>mix(n,sky,t);
      const body=`<rect x="-7" y="-16" width="14" height="18" fill="${c('#6d4526')}"/><path d="${treeShape}" fill="${c(GREEN)}" stroke="#fff6e0" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/>${has('shade')?`<path d="${treeShape}" fill="url(#${id}-shade)" opacity="${1-t}"/>`:''}`;
      out+=`<g transform="translate(${x} ${y}) scale(${s})" ${has('blur')&&i?`filter="url(#${id}-blur${i})"`:''}>${has('shadow')?`<path d="M-6 0L8 0L150 26Q120 40 84 30Z" fill="#10142f" opacity="${f(.34*(1-t))}"/>`:''}${body}</g>`;});
    return out;
  }
  demos['depth-cues']=root=>{
    const set=new Set();
    root.innerHTML=frame({title:'Three paper trees.',lead:'They start flat and equal. Turn cues on one at a time, or mix them.',
      controls:`<fieldset class="heatmap-field"><legend>Depth cues</legend><div class="heatmap-segments">${Object.entries(cues).map(([id,name])=>`<button type="button" data-cue="${id}" aria-pressed="false">${name}</button>`).join('')}</div></fieldset><fieldset class="heatmap-field"><legend>Quick choices</legend><div class="heatmap-segments cue-quick"><button type="button" data-cues="">Flat</button><button type="button" data-cues="overlap">Overlap only</button><button type="button" data-cues="overlap,size,height,lines,shadow,haze">Landscape</button></div></fieldset>`,
      body:stage(),foot:'Original drawing. The three trees are the same shape throughout.'});
    const notes={overlap:'The covered tree must be further back. No other cue is needed to know the order.',size:'We assume that the trees are equally tall, so the smaller ones look distant.',height:'On open ground, things that stand higher on the page seem further away.',lines:'The edges of the path would be parallel in life. As they close in, the ground tips back.',shade:'A light side and a dark side turn paper into solid form.',shadow:'The shadow fixes each tree to the ground and shows where the light is.',haze:'Far trees lose contrast and take on the colour of the air.',blur:'Only the near tree is sharp, as in a photograph. It also tells you where to look.'};
    const paint=last=>{
      root.querySelectorAll('[data-cue]').forEach(el=>el.setAttribute('aria-pressed',String(set.has(el.dataset.cue))));
      draw(root,picture(560,300,`Three trees with ${set.size?[...set].map(k=>cues[k].toLowerCase()).join(', '):'no depth cues'}`,trees(set)));
      if(last&&set.has(last))say(root,cues[last],notes[last]);else if(!set.size)say(root,'Flat','Same size, same line, no overlap. Nothing says which tree is nearest.');else say(root,`${set.size} ${set.size===1?'cue':'cues'}`,set.size>3?'The cues agree with each other, so the scene opens up at once.':'Try adding one more, or removing the one you think matters most.');
    };
    root.querySelectorAll('[data-cue]').forEach(el=>el.addEventListener('click',()=>{const k=el.dataset.cue;if(!set.delete(k))set.add(k);paint(k);}));
    root.querySelectorAll('[data-cues]').forEach(el=>el.addEventListener('click',()=>{set.clear();el.dataset.cues.split(',').filter(Boolean).forEach(k=>set.add(k));paint(el.dataset.cues==='overlap'?'overlap':'');}));
    paint();
  };

  /* 8. Figure and ground. Each picture is one edge, mirrored, so both sides share it. */
  const profile='C236 34 226 50 224 70C223 82 230 90 226 100C222 110 206 124 205 131C205 137 218 137 220 142C221 147 213 151 214 156C215 161 221 163 219 169C217 175 211 178 214 188C217 200 238 200 240 216C242 236 222 250 206 262';
  const mirror=d=>d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,(_,x,y)=>`${560-Number(x)} ${y}`);
  const leftSide=`M0 0H214${profile.replace('C236 34','C232 14')}L206 300H0Z`,rightSide=mirror(leftSide).replace('M560 0H214','M560 0H346').replace('H0Z','H560Z');
  const bottleLeft='M0 0H256V64C256 92 222 98 222 132V300H0Z',bottleRight='M560 0H304V64C304 92 338 98 338 132V300H560Z';
  const scenes={
    faces:{names:['two faces','a vase'],sides:[leftSide,rightSide],a:`<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M176 84Q190 74 204 82M178 98Q190 90 200 99Q189 105 178 98Z"/><path d="M96 104Q80 100 80 118T98 138M184 168Q198 172 210 168"/></g><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" transform="translate(560) scale(-1 1)"><path d="M176 84Q190 74 204 82M178 98Q190 90 200 99Q189 105 178 98Z"/><path d="M96 104Q80 100 80 118T98 138M184 168Q198 172 210 168"/></g>`,b:c=>`<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M226 24H334M246 214H314M232 246H328"/><path d="M250 70Q280 92 310 70M250 88Q280 110 310 88"/></g>`},
    bottle:{names:['two leaves','a bottle'],sides:[bottleLeft,bottleRight],a:`<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M20 290Q110 190 206 40M70 230Q70 170 60 140M112 172Q112 120 100 84M84 214Q140 214 190 236M130 146Q170 150 206 172"/><path d="M540 290Q450 190 354 40M490 230Q490 170 500 140M448 172Q448 120 460 84M476 214Q420 214 370 236M430 146Q390 150 354 172"/></g>`,b:c=>`<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M262 22H298M262 36H298"/><rect x="236" y="166" width="88" height="70" rx="6"/><path d="M256 190H304M256 210H290"/></g>`}
  };
  function figure(id,push,flip){
    const s=scenes[id],[side,middle]=flip?['#fff3da',INK]:[INK,'#fff3da'];
    return `<rect width="560" height="300" fill="${push==='sides'?mix(middle,'#9aa1bd',.35):middle}"/><g fill="${push==='middle'?mix(side,'#9aa1bd',.55):side}">${s.sides.map(d=>`<path d="${d}"/>`).join('')}</g>${push==='sides'?s.a.replaceAll('#fff',flip?INK:'#fff'):push==='middle'?s.b(flip?SAND:RUST):''}`;
  }
  demos['figure-and-ground']=root=>{
    const settings={scene:'faces',push:'even',flip:'off'};
    root.innerHTML=frame({title:'Who owns the edge?',lead:'Look at the even version for a few seconds. Then help one side win.',
      controls:segments('scene','Picture',[['faces','Faces or vase'],['bottle','Leaves or bottle']],'faces')+segments('push','Help',[['even','Neither side'],['sides','The outer shapes'],['middle','The middle shape']],'even')+segments('flip','Colours',[['off','Dark outside'],['on','Dark inside']],'off'),
      body:stage(),foot:'Original drawings of a well-known kind of illusion.'});
    bind(root,settings,()=>{const s=scenes[settings.scene],[a,b]=s.names;draw(root,picture(560,300,`Shapes that can be read as ${a} or ${b}`,figure(settings.scene,settings.push,settings.flip==='on')));
      say(root,...({even:['Even',`Both sides are plain, so you can see ${a} or ${b}. Most people switch between them.`],sides:[`Mostly ${a}`,`Lines on the outer shapes give them something to be. The middle sinks back and becomes background.`],middle:[`Mostly ${b}`,`Details in the middle and a weaker colour outside bring ${b} forward.`]}[settings.push]));});
  };

  /* 9. Composition guides. Each function returns lines and points in a frame of w by h. */
  const formats={classic:['3:2',480,320],golden:['Golden',518,320],wide:['16:9',560,315],square:['1:1',320,320]};
  const cross=(xs,ys)=>xs.flatMap(x=>ys.map(y=>[x,y]));
  const lattice=(w,h,xs,ys)=>({lines:[...xs.map(x=>[[x,0],[x,h]]),...ys.map(y=>[[0,y],[w,y]])],points:cross(xs,ys)});
  const guides={
    none:['No guide','The boat sits in the middle. The picture is calm, but it has little tension.',(w,h)=>({lines:[],points:[[w/2,h/2]]})],
    thirds:['Rule of thirds','Two lines each way, and four places to try.',(w,h)=>lattice(w,h,[w/3,w*2/3],[h/3,h*2/3])],
    golden:['Golden cut','The lines sit a little nearer the middle than thirds. In practice the difference is small.',(w,h)=>lattice(w,h,[w*.382,w*.618],[h*.382,h*.618])],
    rabatment:['Rabatment','Fold a square in from each end. Its inner side is a strong place for an edge or a subject.',(w,h)=>w===h?{lines:[],points:[[w/2,h/2]]}:{lines:[[[h,0],[h,h]],[[w-h,0],[w-h,h]],[[0,0],[h,h]],[[0,h],[h,0]],[[w-h,0],[w,h]],[[w-h,h],[w,0]]],points:[[h,h*.62],[w-h,h*.62]]}],
    diagonal:['Diagonals','Draw the diagonals, then a line from each corner that meets them at a right angle. The four meeting points are sometimes called occult centres.',(w,h)=>{const t=h*h/(w*w+h*h),p=[[w*t,h*t],[w*(1-t),h*(1-t)],[w*t,h*(1-t)],[w*(1-t),h*t]];return {lines:[[[0,0],[w,h]],[[0,h],[w,0]],[[w,0],p[1]],[[0,h],p[0]],[[0,0],p[2]],[[w,h],p[3]]],points:p};}]
  };
  const boat=(x,y,s)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M-34 16H34L22 34H-24Z" fill="${RUST}"/><path d="M0 14V-52" stroke="${INK}" stroke-width="3"/><path d="M4 -50Q38 -22 30 8H4Z" fill="#fff"/><path d="M-4 -40Q-24 -14 -24 8H-4Z" fill="${SAND}"/></g>`;
  function seascape(formatId,guideId,spot,show){
    const [,w,h]=formats[formatId],{lines,points}=guides[guideId][2](w,h);
    const usable=[...points].sort((a,b)=>b[1]-a[1]||a[0]-b[0]),low=usable.filter(p=>Math.abs(p[1]-usable[0][1])<1),at=spot==='right'?low[low.length-1]:low[0];
    const horizon=guideId==='none'?h*.5:guideId==='golden'?h*.382:h/3,side=at[0]<w/2-1;
    const cliff=`<path d="M0 ${f(horizon-86)}Q46 ${f(horizon-92)} 70 ${f(horizon-54)}T122 ${f(horizon+4)}L0 ${f(horizon+4)}Z" fill="#6b7f8f"/><path d="M0 ${f(horizon-86)}Q46 ${f(horizon-92)} 70 ${f(horizon-54)}Q30 ${f(horizon-66)} 0 ${f(horizon-62)}Z" fill="#8fae7e"/>`;
    const id='sea-'+formatId+guideId+(show?1:0);
    return {w,h,body:`<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="#f6c89a"/><stop offset="1" stop-color="#fdeccb"/></linearGradient><clipPath id="${id}-c"><rect width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${id}-c)"><rect width="${w}" height="${h}" fill="url(#${id})"/>${guideId==='none'?'':`<g ${side?`transform="translate(${w}) scale(-1 1)"`:''}>${cliff}</g>`}<rect y="${f(horizon)}" width="${w}" height="${h}" fill="#4f7fa8"/><path d="${times(16,i=>{const y=horizon+12+i*i*1.35,x=(i*137)%w;return `M${x} ${f(y)}h${18+i*4}`;})}" stroke="#a9cbe2" stroke-width="2.5" stroke-linecap="round"/>${boat(at[0],at[1],h/300)}</g>${show?`<g stroke="#fff" stroke-width="4.5" opacity=".65">${lines.map(l=>line(...l)).join('')}</g><g stroke="${INK}" stroke-width="1.8" stroke-dasharray="7 5">${lines.map(l=>line(...l)).join('')}</g>${guideId==='none'?'':points.map(p=>`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="7" fill="${SAND}" stroke="${INK}" stroke-width="2"/>`).join('')}`:''}`};
  }
  demos['composition-guides']=root=>{
    const settings={guide:'thirds',format:'classic',spot:'right',show:'on'};
    root.innerHTML=frame({title:'Where should the boat go?',lead:'Try a guide and a format. Then hide the lines and judge the picture.',
      controls:segments('guide','Guide',Object.entries(guides).map(([id,[name]])=>[id,name]),'thirds')+segments('format','Format',Object.entries(formats).map(([id,[name]])=>[id,name]),'classic')+segments('spot','Boat',[['left','Left'],['right','Right']],'right')+segments('show','Lines',[['on','Shown'],['off','Hidden']],'on'),
      body:stage(),foot:'Original drawing. The boat moves to the guide’s lower point on the side you choose.'});
    bind(root,settings,()=>{const {w,h,body}=seascape(settings.format,settings.guide,settings.spot,settings.show==='on'),[name,text]=guides[settings.guide];
      draw(root,picture(w,h,`Seascape with a small boat, composed with: ${name.toLowerCase()}`,body));say(root,name,settings.guide==='rabatment'&&settings.format==='square'?'A square has nothing left over to fold, so rabatment gives no lines here. The boat returns to the middle.':text);});
  };

  /* 10. Golden section */
  const PHI=(1+Math.sqrt(5))/2;
  function cutArt(percent){
    const a=percent/100,W=480,x=40+W*a,whole=1/a,parts=a/(1-a),bar=(y,ratio,label,fill)=>`<text x="40" y="${y-8}" font-size="15" fill="${INK}">${label}</text><rect x="40" y="${y}" width="${f(ratio*140)}" height="24" rx="3" fill="${fill}"/><text x="${f(50+ratio*140)}" y="${y+18}" font-size="16" font-weight="700" fill="${INK}">${ratio.toFixed(3)}</text>`;
    return `<rect x="40" y="46" width="${f(W*a)}" height="44" fill="${BLUE}"/><rect x="${f(x)}" y="46" width="${f(W*(1-a))}" height="44" fill="${ORANGE}"/><path d="M${f(x)} 32V104" stroke="${INK}" stroke-width="3"/><g font-size="16" font-weight="700"><text x="52" y="74" fill="#fff">longer</text><text x="${f(x+12)}" y="74" fill="${INK}">shorter</text></g>${bar(154,whole,'Whole ÷ longer',BLUE)}${bar(222,parts,'Longer ÷ shorter',ORANGE)}`;
  }
  function goldenSquares(steps,spiral,W=518){
    let x=0,y=0,w=W,h=W/PHI,out='',curve='';const fills=[BLUE,'#6a6fce',ORANGE,SAND,PALE,'#9fd3b4'];
    for(let i=0;i<steps;i++){const d=i%4,s=Math.min(w,h);let sx=x,sy=y;
      if(d===0){x+=s;w-=s;}else if(d===1){y+=s;h-=s;}else if(d===2){sx=x+w-s;w-=s;}else{sy=y+h-s;h-=s;}
      out+=`<rect x="${f(sx)}" y="${f(sy)}" width="${f(s)}" height="${f(s)}" fill="${fills[i%6]}" stroke="#fff" stroke-width="2"/>`;
      const [from,to]=[[[sx,sy+s],[sx+s,sy]],[[sx,sy],[sx+s,sy+s]],[[sx+s,sy],[sx,sy+s]],[[sx+s,sy+s],[sx,sy]]][d];curve+=`M${from.map(f)}A${f(s)} ${f(s)} 0 0 1 ${to.map(f)}`;}
    out+=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="#fff" stroke="${INK}" stroke-width="1"/>`;
    return out+(spiral?`<path d="${curve}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:'');
  }
  const claims=[['Holds up','Squares inside a golden rectangle','Cut off a square and the rest has the same shape. This is geometry and always works.'],['Holds up','Spirals in many plants','Counts of neighbouring spirals are often Fibonacci numbers, whose ratio comes close to the golden one.'],['Doubtful','The Parthenon was built on it','The idea dates from the 1850s, and the measurements do not fit well.'],['Doubtful','It is written into the human body','Bodies vary. With enough measurements, some pair will come close to any ratio.'],['Doubtful','A nautilus shell is a golden spiral','The shell does grow by a steady ratio, but at a different rate.'],['Doubtful','People find it the most beautiful shape','The evidence is thin, and preferences differ widely.']];
  demos['golden-section']=root=>{
    const settings={view:'cut',cut:52,steps:4};
    root.innerHTML=frame({title:'Find the cut.',lead:'Slide until both bars have the same length. Only one place works.',
      controls:segments('view','Show',[['cut','Cut a line'],['squares','Squares in a rectangle'],['claims','Claims, checked']],'cut')+range('cut','Longer part',50,70,52,'%').replace('min=','step="0.1" min=')+range('steps','Squares',1,9,4),
      body:stage(),foot:'Original demo. The claims follow Chris Budd’s article in Plus Magazine, listed under Sources.'});
    bind(root,settings,()=>{
      showRange(root,'cut',settings.view==='cut');showRange(root,'steps',settings.view==='squares');
      if(settings.view==='cut'){const a=settings.cut/100,whole=1/a,parts=a/(1-a),off=Math.abs(whole-parts);draw(root,picture(560,270,`Line cut at ${settings.cut} percent. The two ratios are ${whole.toFixed(3)} and ${parts.toFixed(3)}`,cutArt(settings.cut)));
        off<.006?say(root,'That is the golden section','Both ratios are about 1.618. The whole relates to the longer part as the longer part relates to the shorter.'):say(root,parts<whole?'Move the cut to the right':'Move the cut to the left',off<.09?'Very close. You can hardly see the difference from the real thing, which is why 5:8 works just as well.':'The two ratios are still different.');}
      else if(settings.view==='squares'){draw(root,picture(518,320.2,`Golden rectangle with ${settings.steps} squares removed and a spiral`,goldenSquares(settings.steps,true)));say(root,`${settings.steps} ${settings.steps===1?'square':'squares'}`,'The white rectangle that is left always has the same proportions as the one you started with. Quarter circles in the squares make a close copy of the golden spiral.');}
      else {draw(root,`<ul class="claim-list">${claims.map(([verdict,title,text])=>`<li data-verdict="${verdict==='Holds up'?'yes':'no'}"><span>${verdict==='Holds up'?'✓':'?'} ${verdict}</span><strong>${title}</strong><p>${text}</p></li>`).join('')}</ul>`);say(root,'Two of six','The geometry and the plants hold up. The famous stories about buildings, bodies, and beauty do not have good evidence behind them.');}
    });
  };

  /* 11. Spirals */
  function turning(kind,turns){
    const c=[280,160],max=145,points=[];
    for(let i=0;i<=turns*72;i++){const t=i/72,r=kind==='even'?max*t/turns:max*Math.exp((t-turns)*Math.log(kind==='grow'?2.1:1));points.push([c[0]+r*Math.cos(t*2*Math.PI),c[1]+r*Math.sin(t*2*Math.PI)]);}
    const [x,y]=points[points.length-1];
    return `${kind==='even'?times(5,i=>`<circle cx="280" cy="160" r="${f(max*(i+1)/5)}" fill="none" stroke="#d5daea" stroke-width="1.5"/>`):times(5,i=>`<circle cx="280" cy="160" r="${f(max/2.1**i)}" fill="none" stroke="#d5daea" stroke-width="1.5"/>`)}<path d="M${points.map(p=>p.map(f)).join('L')}" fill="none" stroke="${kind==='even'?BLUE:RUST}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f(x)}" cy="${f(y)}" r="9" fill="${SAND}" stroke="${INK}" stroke-width="2.5"/>`;
  }
  const seeds=(angle,n=420,c=[280,160],k=7)=>times(n,i=>{const r=k*Math.sqrt(i+.5),t=rad(i*angle);return `<circle cx="${f(c[0]+r*Math.cos(t))}" cy="${f(c[1]+r*Math.sin(t))}" r="${f(k*.62)}" fill="${[BLUE,ORANGE,RUST][i%3]}"/>`;});
  demos.spirals=root=>{
    const settings={kind:'seeds',angle:137.5,turns:4};
    root.innerHTML=frame({title:'Turn, step, repeat.',lead:'In the seed head, move the angle very slightly and look for gaps.',
      controls:segments('kind','Spiral',[['seeds','Seed head'],['even','Even'],['grow','Growing']],'seeds')+range('angle','Turn between seeds',130,145,137.5,'°').replace('min=','step="0.1" min=')+range('turns','Turns',2,8,4),
      body:stage(),foot:'Original drawing with 420 seeds, placed with Vogel’s formula.'});
    bind(root,settings,()=>{const seed=settings.kind==='seeds';showRange(root,'angle',seed);showRange(root,'turns',!seed);
      draw(root,picture(560,320,seed?`Seed head with ${settings.angle} degrees between seeds`:`${settings.kind==='even'?'Even':'Growing'} spiral with ${settings.turns} turns`,seed?seeds(settings.angle):turning(settings.kind,settings.turns)));
      if(seed){const off=Math.abs(settings.angle-137.5);say(root,settings.angle+'°',off<.05?'Seeds fill the disc evenly, and spirals run both ways. This is close to the golden angle.':off<.35?'Only a fraction of a degree away, and clear arms and gaps already appear near the rim.':'The seeds line up in arms and leave empty wedges. A plant would waste a lot of space this way.');}
      else say(root,settings.kind==='even'?'Even spiral':'Growing spiral',settings.kind==='even'?'The gap between turns never changes. Good for paths, coils, and timelines.':'Every turn is 2.1 times as wide as the last one. Shells and horns grow roughly like this, because they keep their shape while they get bigger.');
    });
  };

  /* Card previews reuse the same drawing code. */
  const inset=(x,y,w,h,vw,vh,body,extra='')=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" ${extra}>${body}</svg>`;
  const small=knot(5,2,{'5,2':'|','2,1':'x'},14,[SAND,'#8fb7e8'],8);
  Object.assign(sketches,{
    'symmetry-types':times(6,i=>at(165,65,`rotate(${i*60}) translate(0 -10) scale(.62)`,leaf())),
    'repeat-patterns':inset(0,0,330,130,430,170,repeat('drop','across',false),'preserveAspectRatio="xMidYMid slice"'),
    'stripe-free-scatter':inset(0,0,330,130,300,118,scatter(plans.scatter[1],[3,1],false),'preserveAspectRatio="xMidYMid slice"'),
    'star-patterns':inset(0,0,330,130,430,170,starField('octagon',60,'filled'),'preserveAspectRatio="xMidYMid slice"'),
    knotwork:inset(20,8,290,114,small.w,small.h,small.art),
    spirals:inset(75,2,180,126,130,320,seeds(137.5),'preserveAspectRatio="xMidYMid meet" overflow="visible"').replace('viewBox="0 0 130 320"','viewBox="100 6 360 308"'),
    'golden-section':inset(74,8,182,114,518,320.2,goldenSquares(7,true)),
    'projection-types':inset(-14,20,130,92,560,330,house('front',false))+inset(98,12,140,106,560,330,house('iso',false))+inset(214,14,130,102,560,330,house('two',false)),
    'depth-cues':inset(0,0,330,130,560,220,`<g transform="translate(0 -72)">${trees(new Set(['overlap','size','height','lines','shadow','haze']),'depth-card')}</g>`,'preserveAspectRatio="xMidYMid slice"'),
    'figure-and-ground':inset(45,0,240,130,560,300,figure('faces','even',false),'preserveAspectRatio="xMidYMid slice"'),
    'composition-guides':(()=>{const s=seascape('classic','thirds','right',true);return inset(69,2,192,126,s.w,s.h,s.body.replaceAll('sea-','sea-card-'));})()
  });
  window.DesignpediaGeometryArt={knot,starField,house,goldenSquares,leaf,strands,picture};
})();
