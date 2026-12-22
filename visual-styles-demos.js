/* Demonstrations for Icon types, Illustration styles, and Game icon conventions. Entries are in visual-styles-content.js. */
(() => {
  const {demos,sketches,frame,segments,range,bind}=window.DesignpediaPatternDemos;
  const src=(folder,file)=>`./assets/${folder}/${file}`;
  const facts=list=>`<dl class="style-facts">${list.map(([term,text])=>`<div><dt>${term}</dt><dd>${text}</dd></div>`).join('')}</dl>`;

  /* id, file, name, family, recolours with text, smallest comfortable size, recognise, good for, watch out */
  const types=[
    ['outline','outline.svg','Outline','line',1,16,'One line weight, no fill.','Toolbars, menus, and any set that must sit beside text.','Thin lines fade on photos and at very small sizes.'],
    ['filled','filled.svg','Filled','line',1,16,'A solid silhouette with details cut out.','Tab bars, map pins, and the selected state of an outline icon.','A full row of solid icons feels heavy.'],
    ['duotone','duotone.svg','Duotone','line',0,20,'One hue in two strengths: a line and a pale fill.','Feature lists and dashboards that need a little brand colour.','The pale layer can vanish on a tinted background.'],
    ['flat','flat.svg','Flat colour','colour',0,24,'Simple shapes in several solid colours, with no outline or shadow.','Infographics, categories, and friendly explanations.','Neighbouring colours need different lightness, or the shapes merge.'],
    ['filled-outline','filled-outline.svg','Filled outline','colour',0,24,'Flat colour held inside an even dark outline.','Playful products, stickers, and children’s learning.','The dark line needs a light edge on dark backgrounds.'],
    ['isometric','isometric.svg','Isometric','depth',0,48,'Depth without perspective: parallel edges stay parallel.','Diagrams of systems, places, and equipment.','Every object must use the same angle, and faces get tiny when small.'],
    ['skeuomorphic','skeuomorphic.svg','Skeuomorphic','depth',0,48,'Imitates real materials, such as metal, leather, and glass.','App icons, games, and tools that echo a physical object.','Slow to draw, and the detail turns to noise when small.'],
    ['glass','glass.svg','Glass','depth',0,48,'A frosted, see-through layer over blurred colour.','Large feature pictures and colourful backgrounds.','Low contrast. The symbol can disappear on a pale page.'],
    ['clay-3d','clay-3d.webp','3D render, clay','depth',0,48,'A real 3D model with soft, matt light and rounded edges.','Welcome screens, empty states, and rewards.','A picture file, so it cannot follow the text colour. Export several sizes.'],
    ['glossy-3d','glossy-3d.webp','3D render, glossy','depth',0,48,'The same model with a shiny coating and sharp reflections.','Game shops, badges, and campaigns that want to feel like toys.','Bright highlights compete with the symbol. Keep reflections in the same place across a set.'],
    ['pixel','pixel.svg','Pixel','hand',0,32,'Built from visible squares on a small grid.','Games and anything with a retro computer mood.','Scale by whole numbers only, or the squares become uneven.'],
    ['hand-drawn','hand-drawn.svg','Hand-drawn','hand',0,32,'Uneven lines, small overshoots, and loose colour.','Food, craft, education, and personal projects.','Too much wobble across a big set starts to look careless.']
  ];
  demos['icon-types']=root=>{
    const settings={type:'clay-3d',family:'all',ground:'light',size:88};
    root.innerHTML=frame({title:'One camera, twelve ways.',lead:'Choose a type, then shrink the icons or change what is behind them.',className:'icon-types-demo',
      controls:segments('family','Show',[['all','All twelve'],['line','Line & solid'],['colour','Flat colour'],['depth','Depth & material'],['hand','Handmade & pixel']],'all')+segments('ground','Background',[['light','Light'],['dark','Dark'],['photo','Colourful']],'light')+range('size','Icon size',16,112,88,' px'),
      body:`<div class="style-split"><div class="type-grid" role="group" aria-label="Icon types">${types.map(([id,file,name,family])=>`<button type="button" class="type-tile" data-set="type" data-option="${id}" data-family="${family}" aria-pressed="${id===settings.type}"><span class="type-stage"><img src="${src('icon-types',file)}" alt=""></span><span class="type-name">${name}</span></button>`).join('')}</div><div class="style-detail" data-type-detail aria-live="polite"></div></div>`,
      foot:'The camera is original. Ten versions are drawn as vectors; the two 3D versions are rendered from one model in Blender.'});
    const demo=root.querySelector('.icon-types-demo');
    bind(root,settings,()=>{
      demo.style.setProperty('--type-size',settings.size+'px');demo.dataset.ground=settings.ground;
      root.querySelectorAll('.type-tile').forEach(tile=>{tile.hidden=settings.family!=='all'&&tile.dataset.family!==settings.family;});
      const [id,file,name,,recolour,min,tell,good,watch]=types.find(t=>t[0]===settings.type);
      demo.querySelectorAll('.type-tile').forEach(tile=>{const type=types.find(t=>t[0]===tile.dataset.option);tile.classList.toggle('recolours',!!type[4]);});
      root.querySelector('[data-type-detail]').innerHTML=`<div class="detail-picture ${recolour?'recolours':''}"><img src="${src('icon-types',file)}" alt="Camera icon, ${name.toLowerCase()} style"></div><h3>${name}</h3><div class="size-strip ${recolour?'recolours':''}">${[16,24,32,48].map(s=>`<span><img src="${src('icon-types',file)}" width="${s}" height="${s}" alt=""><small class="${s<min?'too-small':''}">${s} px${s<min?' · small':''}</small></span>`).join('')}</div>${facts([['Recognise it',tell],['Good for',good],['Watch out',watch],['Follows text colour',recolour?'Yes':'No, colours are built in']])}`;
    });
  };

  /* id, file, name, group, x and y on the map in percent, recognise, mood, suits, watch out, source number in the entry */
  const styles=[
    ['flat-vector','flat-vector.svg','Flat vector','made',9,92,'Solid shapes, few colours, and at most one step of shadow.','Clear, friendly, neutral.','Products, infographics, and explanations.','So common that it can look like everyone else’s.',1],
    ['line-art','line-art.svg','Line art','made',9,75,'Strokes only. Line weight and spacing do all the work.','Light, calm, technical.','Instructions, empty states, and one-colour printing.','Weak from a distance, and easily overpowered by colour.',1],
    ['isometric','isometric.svg','Isometric','made',9,25,'Parallel edges on a fixed angle, usually 30 degrees, with no vanishing point.','Orderly, like a model world.','Systems, buildings, logistics, and strategy games.','Every object must follow the same grid.',1],
    ['low-poly','low-poly.webp','Low poly','made',9,8,'Large flat facets catch the light, like folded card.','Crisp, playful, game-like.','Games, landscapes, and lightweight 3D.','Faces and small objects are hard to recognise.'],
    ['clay-3d','clay-3d.webp','3D clay render','made',26,8,'Rounded forms, matt material, and soft studio light.','Tactile, cute, polished.','Onboarding, campaigns, and product stories.','Slow to change, and a passing fashion in apps.'],
    ['paper-cut','paper-cut.svg','Paper cut','made',62,14,'Stacked layers with real-looking shadows between them.','Crafted, warm, theatrical.','Seasonal pictures, children’s stories, and covers.','Too many layers bury the subject.'],
    ['watercolour','watercolour.svg','Watercolour','made',91,36,'Uneven washes, darker dried edges, and paper showing through.','Gentle, personal, nostalgic.','Food, travel, nature, and picture books.','Soft edges make small details and text hard to read.'],
    ['ink-engraving','ink-engraving.svg','Ink & hatching','made',91,65,'Tone is built from parallel lines that thicken and tighten.','Serious, historical, expert.','Labels, editorials, and maps.','Fine lines shimmer or fill in when small.'],
    ['risograph','risograph.svg','Risograph','made',91,92,'A few transparent inks in layers, often with grain and small gaps where the layers miss each other.','Independent, warm, energetic.','Posters, zines, and event graphics.','A digital copy of the texture still needs careful overlaps.',11],
    ['pixel-art','pixel-art.svg','Pixel art','made',26,75,'Visible squares and a small, fixed palette.','Retro, precise, playful.','Games and nostalgic interfaces.','Must be scaled by whole numbers.'],
    ['clear-line','clear-line.svg','Clear line','time',58,75,'An even outline around everything, flat colour, and almost no shading. The name Klare Lijn was published in 1977 for the style associated with Hergé.','Readable, adventurous, tidy.','Comics, guides, and detailed scenes.','Everything is equally sharp, so composition must lead the eye.',6],
    ['ukiyo-e','ukiyo-e.svg','Ukiyo-e','time',75,68,'Japanese woodblock prints with carved outlines, one block per colour, and bold cropping. Popular through the Edo period.','Poetic, decorative, dramatic.','Study the originals before borrowing the look.','A living heritage, not a filter. Avoid fake writing and clichés.',3],
    ['art-nouveau','art-nouveau.svg','Art Nouveau','time',75,47,'Long S-shaped “whiplash” curves, plants, and picture and frame growing into one. Around 1890 to 1910.','Organic, elegant, dreamy.','Packaging, posters, and fantasy titles.','Dense ornament competes with information.',4],
    ['art-deco','art-deco.svg','Art Deco','time',26,58,'Symmetry, rays, steps, and geometric ornament. 1920s and 1930s.','Glamorous, confident, formal.','Hotels, cinema, events, and luxury.','Gold on black is quickly a party-invitation cliché.',5],
    ['memphis','memphis.svg','Memphis','time',42,83,'Clashing colours, squiggles, dots, and stripes on simple solids. Shown first in Milan in 1981.','Loud, ironic, joyful.','Youth culture, events, and pop graphics.','Tiring behind text. Keep the reading areas calm.',7],
    ['corporate-memphis','corporate-memphis.svg','Corporate Memphis','time',26,92,'Flat figures with small heads, long bending limbs, and unnatural skin colours. Spread by technology companies in the late 2010s.','Upbeat, generic, approachable.','Quick, inclusive scenes of people doing things.','Widely parodied, and it can make a company look interchangeable.',8],
    ['frutiger-aero','frutiger-aero.svg','Frutiger Aero','time',42,25,'Gloss, water, bubbles, grass, and glowing skies. Technology from about 2005 to 2013.','Optimistic, fresh, shiny.','Nostalgic interfaces and music visuals.','Highlights and blurs reduce contrast behind text.',9],
    ['vaporwave','vaporwave.svg','Vaporwave','time',26,41,'Pink and teal gradients, grids, palms, and old computer graphics. An internet music culture from around 2010.','Dreamy, ironic, nostalgic.','Music, parties, and retro games.','The sunset and grid alone are now a stock formula.',10]
  ];
  demos['illustration-styles']=(root,{article})=>{
    const settings={style:'paper-cut',view:'map',group:'all'};
    root.innerHTML=frame({title:'Where does the lighthouse stand?',lead:'Choose a picture to see what makes the style recognisable, or separate ways of making from times and movements.',className:'style-map-demo',
      controls:segments('view','View',[['map','Map'],['gallery','Gallery']],'map')+segments('group','Show',[['all','All eighteen'],['made','Ways of making'],['time','Times & movements']],'all'),
      body:`<div class="style-scroll" tabindex="0" role="region" aria-label="Illustration styles"><div class="style-plane"><span class="axis top" aria-hidden="true">Deep</span><span class="axis bottom" aria-hidden="true">Flat</span><span class="axis left" aria-hidden="true">Precise</span><span class="axis right" aria-hidden="true">Handmade</span>${styles.map(([id,file,name,group,x,y])=>`<button type="button" class="style-pin" data-set="style" data-option="${id}" data-group="${group}" style="--x:${x};--y:${y}" aria-pressed="${id===settings.style}"><img src="${src('illustration-styles',file)}" alt=""><span>${name}</span></button>`).join('')}</div></div><div class="style-detail wide" data-style-detail aria-live="polite"></div>`,
      foot:'Original studies of one invented lighthouse. Map positions are Designpedia’s judgement. Two pictures are rendered in Blender.'});
    const demo=root.querySelector('.style-map-demo');
    bind(root,settings,()=>{
      demo.dataset.view=settings.view;
      root.querySelectorAll('.style-pin').forEach(pin=>{const out=settings.group!=='all'&&pin.dataset.group!==settings.group;pin.classList.toggle('dimmed',out&&settings.view==='map');pin.hidden=out&&settings.view==='gallery';});
      const [,file,name,group,x,y,tell,mood,suits,watch,source]=styles.find(s=>s[0]===settings.style);
      const near=styles.filter(s=>s[2]!==name).map(s=>[Math.hypot(s[4]-x,s[5]-y),s[2]]).sort((a,b)=>a[0]-b[0]).slice(0,2).map(s=>s[1]);
      root.querySelector('[data-style-detail]').innerHTML=`<img class="style-large" src="${src('illustration-styles',file)}" alt="A lighthouse by the sea in the ${name} style"><div><p class="eyebrow">${group==='made'?'Way of making':'Time or movement'}</p><h3>${name}</h3>${facts([['Recognise it',tell],['Mood',mood],['Suits',suits],['Watch out',watch],['Near on the map',near.join(' and ')]])}${source?`<p class="style-source">Read more: <a href="${article.sources[source-1][1]}" target="_blank" rel="noopener noreferrer">${article.sources[source-1][0]}<span class="sr-only"> (opens in a new tab)</span></a></p>`:''}</div>`;
    });
  };

  /* Original one-colour game glyphs on a 64 px grid. */
  const glyphs={
    burn:'<path fill-rule="evenodd" d="M34 4C38 16 52 22 52 40A20 20 0 0 1 12 40C12 30 18 26 20 17C25 20 27 24 27 29C33 23 35 14 34 4ZM33 33C32 40 24 42 24 49A8.500 8.500 0 0 0 41 49C41 42 36 40 33 33Z"/>',
    freeze:'<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'+[0,60,120,180,240,300].map(a=>`<path transform="rotate(${a} 32 32)" d="M32 32V6M24 11L32 19L40 11"/>`).join('')+'</g>',
    stun:'<path d="M32 21L37.500 33L50 34.500L41 43.500L43.500 56L32 50L20.500 56L23 43.500L14 34.500L26.500 33Z"/><path d="M12 7L14.500 13L21 14L16.500 18.500L17.500 25L12 22L6.500 25L7.500 18.500L3 14L9.500 13ZM51 5L53.500 11L60 12L55.500 16.500L56.500 23L51 20L45.500 23L46.500 16.500L42 12L48.500 11Z"/>',
    shield:'<path fill-rule="evenodd" d="M32 3L57 12V31C57 46 46 56 32 62C18 56 7 46 7 31V12ZM32 10L13.500 16.500V31C13.500 42 22 50 32 55C42 50 50.500 42 50.500 31V16.500Z"/><path d="M32 16L45 20.500V31C45 39 39.500 45 32 49C24.500 45 19 39 19 31V20.500Z"/>',
    heal:'<path fill-rule="evenodd" d="M32 58C10 42 4 32 4 22A14 14 0 0 1 32 16A14 14 0 0 1 60 22C60 32 54 42 32 58ZM28 21V28H21V36H28V43H36V36H43V28H36V21Z"/>',
    strong:'<path d="M46 4L58 6L60 18L34 44L20 30ZM17 33L31 47L26 52L21.500 47.500L11 58A4 4 0 0 1 6 53L16.500 42.500L12 38Z"/><path d="M50 36L62 49H55V60H45V49H38Z"/>',
    weak:'<path d="M10 4L22 16L18 22L25 28L30 24L44 38L38 44L4 16V4ZM45 41L50 46L45.500 50.500L56 58A4 4 0 0 1 53 62L42 54L38 58L33 53Z"/><path d="M52 29L64 16H57V4H47V16H40Z"/>',
    poison:'<path fill-rule="evenodd" d="M32 3C42 19 52 28 52 41A20 20 0 0 1 12 41C12 28 22 19 32 3ZM24 36A4.500 4.500 0 1 0 24 45A4.500 4.500 0 1 0 24 36ZM40 36A4.500 4.500 0 1 0 40 45A4.500 4.500 0 1 0 40 36ZM27 50H37V54H27Z"/>',
    root:'<path d="M26 4H38V26H26Z"/><path fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" d="M32 26V38M8 60Q10 44 22 44T38 32M56 60Q54 44 42 44T26 32M24 60Q26 50 32 50T40 60"/>',
    clock:'<path fill-rule="evenodd" d="M32 4A28 28 0 1 0 32 60A28 28 0 1 0 32 4ZM32 12A20 20 0 1 1 32 52A20 20 0 1 1 32 12Z"/><path d="M32 16A16 16 0 0 1 48 32H32Z"/>',
    skull:'<path fill-rule="evenodd" d="M32 4C16 4 6 15 6 29C6 38 10 43 16 47V58H48V47C54 43 58 38 58 29C58 15 48 4 32 4ZM21 25A7 7 0 1 0 21 39A7 7 0 1 0 21 25ZM43 25A7 7 0 1 0 43 39A7 7 0 1 0 43 25ZM32 38L28 46H36Z"/>'
  };
  const draw=id=>`<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">${glyphs[id]}</svg>`;
  const effects=[['burn','Burning','harm','You take fire damage over time.',3,62],['freeze','Frozen','harm','You cannot move for a moment.',1,35],['stun','Stunned','harm','You cannot act at all.',1,20],['shield','Shielded','help','Something absorbs the next hits.',2,80],['heal','Regenerating','help','You recover health over time.',4,55],['strong','Stronger','help','Your attacks do more damage.',5,90]];
  const words=[['strong','Arrow up','More of something. Joined to a sword, it reads as “stronger attack”.'],['weak','Arrow down, broken blade','Less of something. The break shows what has been damaged.'],['stun','Stars','Dizzy, so unable to act. Borrowed from comics.'],['root','Roots at the feet','Held in place, but often still able to fight.'],['poison','A drop with a face','Harm that continues over time. The drop alone could be water, blood, or healing.'],['shield','Shield','Protection. A crack or a missing piece means it is failing.'],['clock','Clock or emptying ring','Time left, or a skill that is not ready yet.'],['skull','Skull','Deadly, or a very strong enemy. It rarely needs a label for players.']];
  const status=([id,name,kind],stacks,time,large='')=>`<span class="status-icon ${large}" data-kind="${kind}" style="--time:${time}" role="img" aria-label="${name}, ${kind==='help'?'helpful':'harmful'}, ${stacks} ${stacks===1?'stack':'stacks'}, ${time} percent of the time left"><span class="status-ring"></span><span class="status-face">${draw(id)}</span>${stacks>1?`<b>${stacks}</b>`:''}</span>`;
  demos['game-icon-conventions']=root=>{
    const settings={effect:'burn',colour:'on',frames:'different',stacks:3,time:62};
    const tested=(file,alt)=>`<div class="case-sizes">${[96,48,24,16].map((s,i)=>`<span><img src="${src('game-icons',file)}" style="width:${s}px;height:${s}px" alt="${i?'':alt}"><small>${s} px</small></span>`).join('')}</div>`;
    root.innerHTML=frame({title:'Help or harm?',lead:'Pick an effect. Then take away colour and frame shape, and see how fast the row becomes a puzzle.',className:'game-icons-demo',
      controls:segments('effect','Effect',effects.map(([id,name])=>[id,name]),'burn')+segments('colour','Colour',[['on','On'],['off','Off']],'on')+segments('frames','Frames',[['different','Different shapes'],['same','All the same']],'different')+range('stacks','Stacks',1,9,3)+range('time','Time left',0,100,62,'%'),
      body:`<div class="hud"><div data-hud-main></div><div class="hud-copy"><p class="hud-kind" data-hud-kind></p><h3 data-hud-name></h3><p data-hud-text></p></div><div class="hud-row" data-hud-row></div></div><p class="pattern-reading" data-reading aria-live="polite"></p>
      <h3 class="game-heading">Eight words of the language</h3><ul class="game-words">${words.map(([id,name,text])=>`<li><span>${draw(id)}</span><div><h4>${name}</h4><p>${text}</p></div></li>`).join('')}</ul>
      <h3 class="game-heading">Two icons, taken apart</h3><div class="case-list"><figure class="case"><div class="case-stage">${tested('vortex.svg','Three arrows curl towards one centre, with a horned mask outside each arrow')}</div><figcaption><h4>Vortex <span class="ai-label">AI-made</span></h4><p>A crowd-control skill that pulls enemies together.</p><ul><li><strong>Three arrows curling inward</strong> show the pull and its direction.</li><li><strong>Horned masks</strong> say who is pulled: enemies, not allies.</li><li><strong>At 24 pixels and below</strong> the masks become spots and crowd the arrows. A small version could drop them.</li></ul></figcaption></figure><figure class="case"><div class="case-stage">${tested('shield-break.svg','A shield split by a jagged crack, with a burst on one side and chips flying off')}</div><figcaption><h4>Shield Break <span class="ai-label">AI-made</span></h4><p>The enemy’s protection can be, or has been, destroyed.</p><ul><li><strong>The shield</strong> names what is affected.</li><li><strong>The jagged crack</strong> turns “protected” into “breaking”.</li><li><strong>The burst and flying chips</strong> show a hit, so it reads as an event and not as an old shield.</li></ul></figcaption></figure></div><p class="case-credit">Vortex and Shield Break were made with ChatGPT for Wishkeeper, a project by the owner of this site. They are shown as examples of the conventions.</p>`,
      foot:'The status glyphs are original to Designpedia. Effects and numbers are invented.'});
    const demo=root.querySelector('.game-icons-demo');
    bind(root,settings,key=>{
      const effect=effects.find(e=>e[0]===settings.effect);
      if(key==='effect')[['stacks',effect[4]],['time',effect[5]]].forEach(([name,value])=>{settings[name]=value;const input=root.querySelector(`[data-range="${name}"]`);input.value=value;root.querySelector(`[data-output="${name}"]`).textContent=value+input.dataset.unit;});
      demo.dataset.colour=settings.colour;demo.dataset.frames=settings.frames;
      root.querySelector('[data-hud-main]').innerHTML=status(effect,settings.stacks,settings.time,'large');
      root.querySelector('[data-hud-kind]').textContent=effect[2]==='help'?'Helps you':'Hurts you';root.querySelector('[data-hud-name]').textContent=effect[1]+(settings.stacks>1?' × '+settings.stacks:'');root.querySelector('[data-hud-text]').textContent=effect[3];
      root.querySelector('[data-hud-row]').innerHTML=effects.map(e=>e[0]===settings.effect?status(e,settings.stacks,settings.time):status(e,e[4],e[5])).join('');
      root.querySelector('[data-reading]').textContent=settings.colour==='on'?(settings.frames==='different'?'Colour and frame agree: red diamonds hurt, gold circles help. Either one is enough on its own.':'Only colour separates help from harm. A colour-blind player, or a bright screen, can lose that.'):(settings.frames==='different'?'Without colour, the diamond and the circle still sort the row at a glance.':'Now every picture must be learned one by one before the row makes sense.');
    });
  };

  const picture=(folder,file,x,y,w,h)=>`<image href="${src(folder,file)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
  sketches['icon-types']=['outline.svg','flat.svg','clay-3d.webp'].map((file,i)=>picture('icon-types',file,[6,108,206][i],[20,20,4][i],[90,90,124][i],[90,90,124][i])).join('');
  sketches['illustration-styles']=['flat-vector.svg','ukiyo-e.svg','clay-3d.webp','vaporwave.svg','watercolour.svg','art-deco.svg'].map((file,i)=>picture('illustration-styles',file,2+(i%3)*110,2+Math.floor(i/3)*64,106,60)).join('');
  sketches['game-icon-conventions']=[['burn',0],['stun',0],['shield',1],['heal',1]].map(([id,help],i)=>`<g transform="translate(${46+i*79} 65)">${help?'<circle r="33" fill="#1c2142" stroke="#ffcf5a" stroke-width="5"/>':'<rect x="-25" y="-25" width="50" height="50" rx="5" transform="rotate(45)" fill="#1c2142" stroke="#ff6b5e" stroke-width="5"/>'}<svg x="-17" y="-17" width="34" height="34" viewBox="0 0 64 64" fill="currentColor" color="${help?'#ffe3a0':'#ffc0b8'}">${glyphs[id]}</svg></g>`).join('');
})();
