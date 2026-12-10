window.DesignpediaStreaks = (() => {
  const initial=[1,1,0,1,1,1,0,1,1,1,1,0,1,1];
  let values=[...initial];
  function mount(root,{icon}) {
    root.innerHTML=`<div class="demo streak-demo"><header class="demo-header"><div><h2>A streak is a sequence, not a total.</h2><p>Toggle any day to see which counts change.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="streak-stats" aria-live="polite"><div>${icon('streak')}<strong id="streak-current"></strong><span>Current streak</span></div><div><strong id="streak-longest"></strong><span>Longest streak</span></div><div><strong id="streak-total"></strong><span>Active days</span></div></div><div class="streak-timeline" aria-label="Illustrative activity from 1 to 14 January 2026"></div><p class="streak-caption">1–14 January 2026 · current streak ends on 14 January. A day qualifies when it has any activity.</p><p class="streak-caption">Filled with a check = active. Empty = missed. No freezes or grace days.</p></div><footer class="demo-bottom"><span>Invented data · changes stay in this session.</span><button class="text-button" id="reset-streak" type="button">Reset example</button></footer></div>`;
    root.querySelector('#reset-streak').addEventListener('click',()=>{values=[...initial];render();});
    function render() {
      const records=values.map((value,i)=>({date:`2026-01-${String(i+1).padStart(2,'0')}`,value}));
      const stats=window.Designpedia.summarizeStreaks(records);
      root.querySelector('#streak-current').textContent=stats.current+' days';
      root.querySelector('#streak-longest').textContent=stats.longest+' days';
      root.querySelector('#streak-total').textContent=values.filter(Boolean).length+' days';
      const timeline=root.querySelector('.streak-timeline');
      timeline.innerHTML=values.map((value,i)=>`<button class="streak-day" type="button" data-streak-day="${i}" aria-label="${i+1} January: ${value?'active':'missed'}; toggle activity" aria-pressed="${Boolean(value)}"><span>${i+1}</span><span class="streak-state">${value?icon('check'):''}</span></button>`).join('');
      timeline.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.streakDay);values[i]=values[i]?0:1;render();timeline.querySelector(`[data-streak-day="${i}"]`).focus({preventScroll:true});}));
    }
    render();
  }
  return {mount};
})();
