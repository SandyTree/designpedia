window.DesignpediaMethods=(()=>{
  const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function mount(root,{article,icon,announce}){
    root.innerHTML=`<div class="demo method-demo"><header class="demo-header"><div><h2>${article.slug==='projections'?'Change an assumption, compare the consequence.':article.slug==='assumption-mapping'?'Make the uncertainty visible.':'Explore a worked example.'}</h2><p>Illustrative material for learning the method.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="method-playground"></div></div><footer class="demo-bottom"><span>Invented examples · no participant findings · notes reset when you leave this entry.</span><button type="button" class="text-button" data-method-reset>Reset example</button></footer></div>`;
    const area=root.querySelector('.method-playground');
    let reset;
    if(article.slug==='projections')reset=projection();
    else if(article.slug==='assumption-mapping')reset=mapping();
    else reset=explorer();
    root.querySelector('[data-method-reset]').addEventListener('click',()=>{reset();announce('Method example reset.');});
    function explorer(){
      let selected=0;const notes={};
      function render(){
        const [id,label,title,description,fields]=article.variants[selected];
        const comprehension=article.slug==='comprehension-testing';
        area.innerHTML=`<fieldset class="heatmap-field"><legend>${article.slug==='iterative-design'?'Learning cycle':'Example variation'}</legend><div class="heatmap-segments method-variants">${article.variants.map((variant,i)=>`<button type="button" data-method-variant="${variant[0]}" aria-pressed="${i===selected}">${variant[1]}</button>`).join('')}</div></fieldset><div class="method-example" data-method-example="${id}">${article.slug==='moodboards'?moodboard(id):''}<p class="eyebrow">${escape(label)} · illustrative</p><h3>${escape(title)}</h3><p class="method-description">${escape(description)}</p>${comprehension?'':fieldMarkup(fields)}<label class="method-note-label" for="method-note">${comprehension?'Explain it in your own words before comparing':'Your question or reflection'}</label><textarea id="method-note" rows="3" maxlength="3000" placeholder="${comprehension?'What does it mean? What would happen next?':'What would you investigate in your own project?'}">${escape(notes[id]||'')}</textarea>${comprehension?`<details class="method-rubric"><summary>Compare with the intended meaning</summary>${fieldMarkup(fields)}<p class="quiet">Compare interpretations; this example does not score your response or validate the design.</p></details>`:''}</div>`;
        area.querySelectorAll('[data-method-variant]').forEach((button,i)=>button.addEventListener('click',()=>{selected=i;render();area.querySelectorAll('[data-method-variant]')[i].focus({preventScroll:true});announce(article.variants[i][1]+' example selected.');}));
        area.querySelector('#method-note').addEventListener('input',event=>{notes[id]=event.target.value;});
      }
      render();return ()=>{selected=0;Object.keys(notes).forEach(key=>delete notes[key]);render();};
    }
    function fieldMarkup(fields){return `<dl class="method-fields">${fields.map(([title,text])=>`<div><dt>${escape(title)}</dt><dd>${escape(text)}</dd></div>`).join('')}</dl>`;}
    function moodboard(id){
      const themes={quiet:['Quiet, tactile','Read slowly.','#f4ecdc','#244b3c','#b1bbaa'],bold:['Bold, graphic','MAKE / TRY / REPEAT','#f5cb42','#38248c','#f0dfef'],technical:['Precise, systematic','Plan. Check. Adjust.','#e6f0f7','#243f55','#81a9d2']};
      const [title,type,paper,ink,accent]=themes[id];
      return `<div class="method-moodboard mood-${id}" style="--mood-paper:${paper};--mood-ink:${ink};--mood-accent:${accent}" aria-label="Original colour, typography, and texture study: ${title}"><div class="mood-type">${type}</div><div class="mood-texture" aria-label="${id==='quiet'?'Fine paper-like':id==='bold'?'Diagonal graphic':'Grid'} texture"></div><div class="mood-swatches">${[paper,ink,accent].map(colour=>`<span style="background:${colour}" aria-label="Colour ${colour}"></span>`).join('')}</div><span class="mood-caption">Original studies · not reference photography</span></div>`;
    }
    function projection(){
      area.innerHTML=`<p class="method-context">Teaching model: start with 100 workshop places. Add the same number of places per month. No seasonal effects, costs, demand, or capacity limits are modelled.</p><div class="method-inputs"><label for="projection-growth">Places added per month <output id="growth-value" for="projection-growth"></output><input id="projection-growth" type="range" min="-10" max="30" step="5" value="10"></label><label for="projection-months">Horizon in months <output id="months-value" for="projection-months"></output><input id="projection-months" type="range" min="1" max="6" value="3"></label></div><div id="projection-result" class="method-result" aria-live="polite"></div><svg class="projection-chart" viewBox="0 0 480 170" role="img" aria-labelledby="projection-chart-title"><title id="projection-chart-title">Conditional workshop capacity projection; exact values in the table below.</title><path d="M40 10V140H460" fill="none" stroke="currentColor"/><polyline id="projection-line" fill="none" stroke="var(--accent)" stroke-width="3"/><text x="40" y="163">Start</text><text x="385" y="163" id="projection-chart-end"></text></svg><table class="data-table"><caption>Conditional places, not a forecast</caption><thead><tr><th>Month</th><th>Places</th></tr></thead><tbody id="projection-table"></tbody></table>`;
      const growth=area.querySelector('#projection-growth'),months=area.querySelector('#projection-months');
      function update(){const g=Number(growth.value),m=Number(months.value);area.querySelector('#growth-value').value=g;area.querySelector('#months-value').value=m;
        area.querySelector('#projection-result').textContent=`100 + (${g} × ${m}) = ${100+g*m} places after ${m} month${m===1?'':'s'}, if the assumptions hold.`;
        const values=Array.from({length:m+1},(_,i)=>100+g*i),max=Math.max(...values,100);
        area.querySelector('#projection-line').setAttribute('points',values.map((value,i)=>`${40+i*420/m},${140-value/max*120}`).join(' '));
        area.querySelector('#projection-chart-end').textContent='Month '+m;
        area.querySelector('#projection-table').innerHTML=values.map((value,i)=>`<tr><th scope="row">${i}</th><td>${value}</td></tr>`).join('');
      }
      growth.addEventListener('input',update);months.addEventListener('input',update);update();return ()=>{growth.value=10;months.value=3;update();};
    }
    function mapping(){
      const assumptions=[['People prefer self-service','Desirability',80,75],['Availability can stay current','Feasibility',90,40],['Support effort is sustainable','Viability',50,65]];
      let selected=0;const positions=assumptions.map(item=>item.slice(2));
      area.innerHTML=`<label class="method-note-label" for="mapped-assumption">Assumption to inspect</label><select id="mapped-assumption">${assumptions.map(([title,lens],i)=>`<option value="${i}">${lens}: ${title}</option>`).join('')}</select><div class="method-matrix-wrap"><span class="matrix-axis-y">Impact if wrong ↑</span><div class="method-matrix" role="img" aria-label="Impact increases upwards; uncertainty increases to the right. Positions are illustrative judgements."><span class="matrix-quadrant">Protect / monitor</span><span class="matrix-quadrant matrix-priority">Investigate early</span><span class="matrix-quadrant">Lower consequence</span><span class="matrix-quadrant">Watch / revisit</span>${assumptions.map((_,i)=>`<span class="matrix-dot" data-matrix-dot="${i}" aria-hidden="true">${i+1}</span>`).join('')}</div><span class="matrix-axis-x">Uncertainty given evidence →</span></div><div class="method-inputs"><label for="mapping-impact">Impact if wrong <output id="impact-value" for="mapping-impact"></output><input id="mapping-impact" type="range" min="0" max="100" step="5"></label><label for="mapping-uncertainty">Uncertainty <output id="uncertainty-value" for="mapping-uncertainty"></output><input id="mapping-uncertainty" type="range" min="0" max="100" step="5"></label></div><p id="mapping-result" class="method-result" aria-live="polite"></p><p class="quiet">0–100 is a teaching scale for relative judgement, not measured probability. Marker numbers match the assumptions in the selector.</p>`;
      const impact=area.querySelector('#mapping-impact'),uncertainty=area.querySelector('#mapping-uncertainty');
      function draw(){positions.forEach(([y,x],i)=>{const dot=area.querySelector(`[data-matrix-dot="${i}"]`);dot.style.left=(6+x*.88)+'%';dot.style.bottom=(6+y*.88)+'%';dot.dataset.selected=String(i===selected);});
        const [y,x]=positions[selected];area.querySelector('#impact-value').value=y;area.querySelector('#uncertainty-value').value=x;
        const status=y>=50&&x>=50?'High impact and high uncertainty: consider investigating early.':y>=50?'High impact with more evidence: check the evidence and monitor.':x>=50?'High uncertainty with lower impact: compare the learning value with other work.':'Lower impact and lower uncertainty: monitor rather than automatically prioritising.';
        area.querySelector('#mapping-result').textContent=`${selected+1}. ${assumptions[selected][0]} — ${status}`;
      }
      function load(){[impact.value,uncertainty.value]=positions[selected];draw();}
      area.querySelector('select').addEventListener('change',event=>{selected=Number(event.target.value);load();});
      for(const input of [impact,uncertainty])input.addEventListener('input',()=>{positions[selected]=[Number(impact.value),Number(uncertainty.value)];draw();});
      load();return ()=>{selected=0;area.querySelector('select').value='0';assumptions.forEach((item,i)=>positions[i]=item.slice(2));load();};
    }
  }
  return {mount};
})();
