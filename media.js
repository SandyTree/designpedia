window.DesignpediaMedia=(()=>{
  const clips=[{key:'new-tail',id:'jFQUE_6Zhn0',title:'A New Tail',image:'assets/video/new-tail.jpg',context:'An early physical prototype: Hiccup makes a replacement tail fin for Toothless.'},{key:'learning-to-fly',id:'ZDyEERuK31Y',title:'Learning to Fly',image:'assets/video/learning-to-fly.jpg',context:'A later flight excerpt: consider how the fin, controls, rider, and dragon have to work together.'}];
  function markup(citations=''){return `<section id="film-example" class="film-example"><h2>In film: designing with Toothless</h2><p>How to Train Your Dragon (2010) offers a fictional illustration of iterative making. Hiccup develops flight aids for Toothless, learns through attempts, and adapts the arrangement. Compare these two excerpts from Movieclips with the broader development sequence in the film.${citations}</p><div class="film-choices" role="group" aria-label="Film excerpts">${clips.map((clip,i)=>`<button type="button" data-film-choice="${clip.key}" aria-pressed="${i===0}">${clip.title}</button>`).join('')}</div><div class="film-player"></div><p class="film-context"></p><a class="film-original" target="_blank" rel="noopener noreferrer"></a><p class="film-credit">How to Train Your Dragon © DreamWorks Animation. Clips published by Movieclips on YouTube.</p><h3>What to look for</h3><ol><li><strong>Make:</strong> what is the prototype intended to change?</li><li><strong>Try:</strong> what does an attempt reveal about the whole arrangement?</li><li><strong>Revise:</strong> what needs to change in the artefact, controls, or coordination?</li></ol><p class="quiet">A fictional teaching example, not evidence for a particular design method. Discuss what each excerpt shows rather than assuming a successful flight proves every design decision.</p></section>`;}
  function mount(root){
    const section=root.querySelector('.film-example');if(!section)return;
    const player=section.querySelector('.film-player');
    function select(clip){
      section.querySelectorAll('[data-film-choice]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filmChoice===clip.key)));
      player.innerHTML=`<button type="button" class="film-play" data-film-play aria-label="Play ${clip.title} from How to Train Your Dragon"><img src="${clip.image}" alt="Movieclips thumbnail for ${clip.title} from How to Train Your Dragon."><span>Play ${clip.title}</span></button>`;
      section.querySelector('.film-context').textContent=clip.context;
      const link=section.querySelector('.film-original');link.href='https://www.youtube.com/watch?v='+clip.id;link.textContent='Watch '+clip.title+' on YouTube (new tab)';
      player.querySelector('button').addEventListener('click',()=>{player.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${clip.id}?autoplay=1&rel=0" title="${clip.title} — How to Train Your Dragon (2010), Movieclips" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;player.querySelector('iframe').focus();});
    }
    section.querySelectorAll('[data-film-choice]').forEach((button,i)=>button.addEventListener('click',()=>select(clips[i])));select(clips[0]);
  }
  return {markup,mount};
})();
