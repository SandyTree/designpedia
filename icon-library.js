/* Compares the generated icon sets. Licence summaries were read from the packages and sites listed in the entry's sources. */
(() => {
  const {demos,frame,segments,range,bind}=window.DesignpediaPatternDemos;
  const libraries=[
    ['lucide','Lucide','ISC, parts MIT','no','Even 2 px outlines. A community continuation of Feather.','https://lucide.dev'],
    ['hugeicons','Hugeicons (free set)','MIT','no','Rounded 1.5 px outlines. Used throughout Designpedia. Other styles are paid.','https://hugeicons.com'],
    ['phosphor','Phosphor','MIT','no','Six weights, from thin to fill and duotone.','https://phosphoricons.com'],
    ['tabler','Tabler Icons','MIT','no','A very large outline set, with filled versions of some icons.','https://tabler.io/icons'],
    ['heroicons','Heroicons','MIT','no','A small set in outline and solid, from the makers of Tailwind CSS.','https://heroicons.com'],
    ['bootstrap','Bootstrap Icons','MIT','no','Drawn on a 16 px grid, so it stays clear at small sizes.','https://icons.getbootstrap.com'],
    ['iconoir','Iconoir','MIT','no','Light 1.5 px outlines with a slightly technical feel.','https://iconoir.com'],
    ['material','Material Icons','Apache 2.0','no','Google’s familiar set, in several styles.','https://fonts.google.com/icons'],
    ['noun','Noun Project','Free account: plan to give credit','yes','Many artists and many styles. Best for unusual, single symbols.','https://thenounproject.com'],
    ['remix','Remix Icon','Remix Icon License 1.0','no','Outline and filled pairs. Not for logos or competing icon libraries.','https://remixicon.com']
  ];
  const {ideas,sets}=window.DesignpediaIconSets;
  const draw=([attrs,body])=>`<svg ${attrs} aria-hidden="true">${body}</svg>`;
  const escape=text=>String(text).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  demos['icon-library']=(root,{icon})=>{
    const settings={idea:'all',credit:'all',size:26};
    root.innerHTML=frame({title:'One idea, many hands.',lead:'Pick an idea to compare how each library draws it.',className:'icon-library-demo',
      controls:segments('idea','Idea',[['all','All ten'],...ideas.map((name,i)=>[i,name])],'all')+segments('credit','Visible credit',[['all','All libraries'],['no','Not required'],['yes','Plan to credit']],'all')+range('size','Icon size',16,48,26,' px'),
      body:`<p class="quiet" data-library-count aria-live="polite"></p><ul class="library-list">${libraries.map(([id,name,licence,credit,text,url])=>`<li data-credit="${credit}" data-library="${id}"><div class="library-icons">${sets[id]?sets[id].map((data,i)=>`<span data-idea="${i}" title="${ideas[i]}">${draw(data)}</span>`).join(''):'<em>Browse on their site</em>'}</div><div><h3>${name}</h3><p>${text}</p><p class="library-licence"><strong>${licence}</strong> · ${credit==='yes'?'credit the creator':'no visible credit needed'}</p><a href="${url}" target="_blank" rel="noopener noreferrer">Open ${name} ${icon('external')}<span class="sr-only"> (opens in a new tab)</span></a></div></li>`).join('')}</ul>${ownShelf()}`,
      foot:'Licences checked 22 December 2026. Read the current licence before you publish.'});
    bind(root,settings,()=>{
      const demo=root.querySelector('.icon-library-demo');demo.style.setProperty('--icon-size',settings.size+'px');demo.dataset.single=String(settings.idea!=='all');
      root.querySelectorAll('[data-idea]').forEach(el=>{el.hidden=settings.idea!=='all'&&el.dataset.idea!==String(settings.idea);});
      let shown=0;root.querySelectorAll('[data-library]').forEach(el=>{el.hidden=settings.credit!=='all'&&el.dataset.credit!==settings.credit;if(!el.hidden)shown++;});
      root.querySelector('[data-library-count]').textContent=`${shown} of ${libraries.length} libraries`;
    });
  };
  function ownShelf(){
    const projects=window.DesignpediaMyIcons;if(!projects.length)return '';
    return `<section class="own-icons" aria-labelledby="own-icons-title"><h3 id="own-icons-title">Made for my own projects</h3>${projects.map(p=>`<div class="own-project"><h4>${escape(p.project)}</h4>${p.note?`<p>${escape(p.note)}</p>`:''}<ul>${p.icons.map(i=>`<li><svg viewBox="${escape(i.viewBox)}" aria-hidden="true">${i.body}</svg><span>${escape(i.name)}</span></li>`).join('')}</ul></div>`).join('')}</section>`;
  }
})();
