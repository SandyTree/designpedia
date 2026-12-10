/* Independent shape, encoding, and layout settings for the calendar playground. */
window.DesignpediaCalendar = (() => {
  const { createDays, heatmapOptions, summarizeStreaks } = window.Designpedia;
  const settings = { shape:'squares', encoding:'heatmap', layout:'year', period:'0', palette:'amber', density:'compact', weekStart:'monday', streaks:false };
  let days = createDays();
  let selectedDate = '2026-03-18';
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const periods = ['Jan–Mar','Apr–Jun','Jul–Sep','Oct–Dec'];
  const dateLabel = date => new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
  const weekday = date => new Date(date+'T00:00:00Z').getUTCDay();
  const firstDay = () => settings.weekStart==='monday' ? 1 : 0;
  const offsetFor = date => (weekday(date)-firstDay()+7)%7;
  const visibleDays = () => settings.layout==='year' ? days : days.filter(d=>Math.floor((Number(d.date.slice(5,7))-1)/3)===Number(settings.period));
  function mount(root, {icon,announce}) {
    root.innerHTML=`<div class="demo heatmap-demo"><header class="demo-header"><div><h2>Calendar playground</h2><p>Combine the settings to compare different approaches.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="heatmap-controls">${Object.entries(heatmapOptions).map(([setting,options])=>`<fieldset class="heatmap-field"><legend>${setting==='shape'?'Shape':setting==='encoding'?'Encoding':'Layout'}</legend><div class="heatmap-segments">${options.map(([value,label])=>`<button type="button" data-setting="${setting}" data-option="${value}" aria-pressed="${settings[setting]===value}">${label}</button>`).join('')}</div></fieldset>`).join('')}</div><details class="heatmap-more"><summary>More options ${icon('chevron-down')}</summary><div class="heatmap-extra-controls"><label>Period<select id="heatmap-period"><option value="0">Jan–Mar 2026</option><option value="1">Apr–Jun 2026</option><option value="2">Jul–Sep 2026</option><option value="3">Oct–Dec 2026</option></select></label><label>Colour<select id="heatmap-palette"><option value="amber">Amber</option><option value="green">GitHub green</option><option value="indigo">Indigo</option></select></label><label>Cell size<select id="heatmap-density"><option value="compact">Compact · 12 px</option><option value="comfortable">Comfortable · 16 px</option></select></label><label>Week starts<select id="heatmap-weekStart"><option value="monday">Monday</option><option value="sunday">Sunday</option></select></label></div></details><div class="heatmap-preview"><div class="calendar-heading"><strong>Reading sessions</strong><span id="calendar-period"></span></div><div id="calendar-chart"></div><div class="legend" id="heatmap-legend"></div></div><p class="heatmap-description" id="calendar-description"></p><details class="data-disclosure"><summary>View the dates and values</summary><div id="calendar-data"></div></details></div><div class="day-detail"><div id="day-detail-text" aria-live="polite"></div><div class="detail-actions"><button class="demo-action primary" id="add-session" type="button">${icon('plus')}Add session</button><button class="demo-action" id="clear-session" type="button">Clear day</button></div></div><footer class="demo-bottom"><span>Invented data · changes stay in this session.</span><button class="text-button" id="reset-calendar" type="button">Reset example</button></footer></div>`;
    const demo=root.querySelector('.heatmap-demo');
    root.querySelector('.heatmap-more').insertAdjacentHTML('afterend','<label class="check-label streak-toggle"><input id="heatmap-streaks" type="checkbox">Highlight streaks <a class="related-inline" href="#/patterns/streaks">About streaks</a></label>');
    const streakToggle=root.querySelector('#heatmap-streaks');
    streakToggle.checked=settings.streaks;
    streakToggle.addEventListener('change',()=>{settings.streaks=streakToggle.checked;render();});
    root.querySelectorAll('[data-setting]').forEach(button=>button.addEventListener('click',()=>{
      settings[button.dataset.setting]=button.dataset.option;
      root.querySelectorAll(`[data-setting="${button.dataset.setting}"]`).forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      render();
      announce(`${heatmapOptions[button.dataset.setting].find(([value])=>value===button.dataset.option)[1]} selected. Other settings preserved.`);
    }));
    ['period','palette','density','weekStart'].forEach(key=>{
      const select=root.querySelector('#heatmap-'+key);
      select.setAttribute('aria-label', {period:'Period',palette:'Colour',density:'Cell size',weekStart:'Week starts'}[key]);
      select.insertAdjacentHTML('afterend',icon('chevron-down'));
      select.value=settings[key];
      select.addEventListener('change',()=>{settings[key]=select.value;render();});
    });
    root.querySelector('#add-session').addEventListener('click',()=>{const day=days.find(d=>d.date===selectedDate);day.value=Math.min(day.value+1,4);render();});
    root.querySelector('#clear-session').addEventListener('click',()=>{days.find(d=>d.date===selectedDate).value=0;render();});
    root.querySelector('#reset-calendar').addEventListener('click',()=>{days=createDays();render();announce('Example data restored. Your display settings have been kept.');});
    function dayMarkup(day, position='') {
      const fraction=day.value===0 ? .25 : .35+day.value*.1625;
      return `<button class="day-cell ${day.date===selectedDate?'selected':''}" type="button" data-date="${day.date}" data-value="${day.value}" title="${dateLabel(day.date)}: ${day.value} sessions" aria-label="${dateLabel(day.date)}: ${day.value} reading ${day.value===1?'session':'sessions'}" aria-pressed="${day.date===selectedDate}" tabindex="${day.date===selectedDate?'0':'-1'}" style="${position}--mark-scale:${fraction}"><span class="day-mark"></span></button>`;
    }
    function render() {
      const visible=visibleDays();
      if(!visible.some(d=>d.date===selectedDate))selectedDate=visible[0].date;
      const chart=root.querySelector('#calendar-chart');
      const scroll=chart.querySelector('.calendar-scroll')?.scrollLeft||0;
      demo.dataset.shape=settings.shape;demo.dataset.encoding=settings.encoding;demo.dataset.layout=settings.layout;demo.dataset.palette=settings.palette;demo.dataset.density=settings.density;
      demo.dataset.streaks=String(settings.streaks);
      root.querySelector('#heatmap-period').disabled=settings.layout==='year';
      root.querySelector('#calendar-period').textContent=`${settings.layout==='year'?'2026':periods[Number(settings.period)]+' 2026'} · example data`;
      const labels=settings.weekStart==='monday'?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      if(settings.layout==='months') {
        const start=Number(settings.period)*3;
        chart.innerHTML=`<div class="month-blocks">${months.slice(start,start+3).map((month,i)=>{
          const subset=visible.filter(d=>Number(d.date.slice(5,7))===start+i+1);
          return `<section class="month-block" aria-label="${month} 2026"><h3>${month}</h3><div class="month-grid" role="group" aria-label="${month} reading sessions; days run left to right"><span class="sr-only">Use Left and Right for adjacent days; Up and Down for adjacent weeks.</span>${labels.map(d=>`<span class="day-label" aria-hidden="true">${d[0]}</span>`).join('')}${'<span aria-hidden="true"></span>'.repeat(offsetFor(subset[0].date))}${subset.map(d=>dayMarkup(d)).join('')}</div></section>`;
        }).join('')}</div>`;
      } else {
        const offset=offsetFor(visible[0].date);
        const weeks=Math.ceil((visible.length+offset)/7);
        const monthLabels=visible.map((day,index)=>({day,index})).filter(({day,index})=>index===0||day.date.endsWith('-01')).map(({day,index})=>{
          const column=Math.floor((index+offset)/7)+2;
          return `<span class="month-label" style="grid-column:${column} / span 3;grid-row:1">${months[Number(day.date.slice(5,7))-1].slice(0,3)}</span>`;
        }).join('');
        chart.innerHTML=`<div class="calendar-scroll"><div class="calendar-week" style="--weeks:${weeks}" role="group" aria-label="Reading sessions for ${settings.layout==='year'?'2026':periods[Number(settings.period)]+' 2026'}. Rows are weekdays, columns are weeks. Use Up and Down for adjacent days, Left and Right for adjacent weeks.">${monthLabels}${labels.map((day,i)=>`<span class="day-label" style="grid-row:${i+2};grid-column:1" aria-hidden="true">${i%2===0?day:''}</span>`).join('')}${visible.map((day,i)=>dayMarkup(day,`grid-row:${(i+offset)%7+2};grid-column:${Math.floor((i+offset)/7)+2};`)).join('')}</div></div>`;
        chart.querySelector('.calendar-scroll').scrollLeft=scroll;
      }
      if(settings.streaks) {
        const stats=summarizeStreaks(visible);
        const highlighted=new Set(stats.runs.filter(run=>run.length>=2).flat());
        chart.querySelectorAll('[data-date]').forEach(button=>button.classList.toggle('in-streak',highlighted.has(button.dataset.date)));
        chart.insertAdjacentHTML('afterbegin',`<p class="streak-readout">Longest: <strong>${stats.longest} days</strong> · At ${dateLabel(visible.at(-1).date)}: <strong>${stats.current} days</strong></p>`);
        chart.insertAdjacentHTML('beforeend','<p class="streak-key">Underline = consecutive active dates (2+ days). Counts apply within the displayed period.</p>');
      }
      chart.querySelectorAll('[data-date]').forEach(button=>{
        button.addEventListener('click',()=>selectDay(button.dataset.date));
        button.addEventListener('keydown',event=>{
          const offsets=settings.layout==='months'?{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}:{ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1};
          if(!(event.key in offsets)&&event.key!=='Home'&&event.key!=='End')return;
          event.preventDefault();
          const i=visible.findIndex(d=>d.date===button.dataset.date);
          const next=event.key==='Home'?0:event.key==='End'?visible.length-1:Math.max(0,Math.min(visible.length-1,i+offsets[event.key]));
          selectDay(visible[next].date,true);
        });
      });
      const legend=root.querySelector('#heatmap-legend');
      if(settings.encoding==='completion')legend.innerHTML='<span class="legend-name">Daily completion</span><i style="background:var(--heat-0)"></i><span>No sessions</span><i style="background:var(--heat-4)"></i><span>One or more</span>';
      else if(settings.encoding==='size')legend.innerHTML=`<span class="legend-name">Sessions per day</span>${[0,1,2,3,4].map(value=>`<i class="size-swatch" style="--swatch-size:${value?3+value*2:3}px;${value?'':'background:var(--heat-0)'}"></i><span>${value}</span>`).join('')}`;
      else legend.innerHTML=`<span class="legend-name">Sessions per day</span>${[0,1,2,3,4].map(value=>`<i style="background:var(--heat-${value})"></i><span>${value}</span>`).join('')}`;
      const encodingText={heatmap:'Colour intensity shows the session count.',completion:'Each day shows whether any activity happened.',size:'Mark size shows the session count; shape stays as selected.'};
      root.querySelector('#calendar-description').textContent=encodingText[settings.encoding];
      root.querySelector('#calendar-data').innerHTML=`<table class="data-table"><caption>Illustrative reading sessions · ${settings.layout==='year'?'2026':periods[Number(settings.period)]+' 2026'}</caption><thead><tr><th scope="col">Date</th><th scope="col">Sessions</th></tr></thead><tbody>${visible.map(d=>`<tr><td>${dateLabel(d.date)}</td><td>${d.value}</td></tr>`).join('')}</tbody></table>`;
      updateDetail();
    }
    function selectDay(date,focus=false) {
      selectedDate=date;
      root.querySelectorAll('#calendar-chart [data-date]').forEach(button=>{
        const active=button.dataset.date===date;
        button.classList.toggle('selected',active);button.setAttribute('aria-pressed',String(active));button.tabIndex=active?0:-1;
        if(active&&focus)button.focus({preventScroll:false});
      });
      updateDetail();
    }
    function updateDetail() {
      const day=days.find(d=>d.date===selectedDate);
      root.querySelector('#day-detail-text').innerHTML=`<strong>${dateLabel(selectedDate)}</strong><span class="detail-value">${day.value} ${day.value===1?'session':'sessions'}${settings.encoding==='completion'?day.value?' · completed':' · not completed':''}</span>`;
      root.querySelector('#add-session').disabled=day.value>=4;
      root.querySelector('#clear-session').disabled=day.value===0;
    }
    render();
  }
  return { mount };
})();
