/* Small original diagrams show each method's characteristic artefact. */
window.DesignpediaPreviews={
  method(article){
    const frame=body=>`<svg class="technique-preview" viewBox="0 0 330 130" aria-hidden="true">${body}</svg>`;
    const box=(x,y,w,h,fill='#e6e8f3')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"/>`;
    const text=(x,y,label,size=10,fill='#53617d')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}">${label}</text>`;
    const line=(x,y,w)=>box(x,y,w,3,'#bac3d3');
    const slug=article.slug;
    if(slug==='user-journeys')return frame([['Discover',12],['Choose',94],['Book',176],['Attend',258]].map(([label,x])=>box(x,12,70,22)+text(x+8,27,label)+line(x,48,55)+line(x,57,40)+box(x,92,70,22,'#e0ebe3')).join('')+'<path d="M20 77 Q66 55 100 76 T184 73 T310 64" fill="none" stroke="#6f8f7a" stroke-width="2"/>'+text(18,127,'Actions → experience → opportunities',9));
    if(slug==='assumption-mapping')return frame(box(65,8,100,50)+box(165,8,100,50,'#dcebdc')+box(65,58,100,50,'#f0f1f6')+box(165,58,100,50)+text(68,124,'Uncertainty →')+text(9,20,'Impact ↑')+[[110,40],[214,29],[191,83]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="9" fill="${i===1?'#4540ad':'#fff'}" stroke="#4540ad"/>`).join('')+text(180,53,'Test first',9));
    if(slug==='personas')return frame(box(32,8,266,113,'#fff')+box(44,20,47,47,'#e4e4f6')+text(105,32,'Goals & context',12)+line(105,44,154)+line(105,54,116)+text(45,85,'Needs')+line(45,93,94)+text(171,85,'Constraints')+line(171,93,103)+line(45,103,77)+line(171,103,85));
    if(slug==='moodboards')return frame(box(29,10,272,110,'#f4ecdc')+box(40,21,143,56,'#365f4b')+text(54,52,'Quiet / tactile',16,'#f4ecdc')+box(191,21,98,56,'#b1bbaa')+box(40,86,40,24,'#b1bbaa')+box(86,86,40,24,'#365f4b')+box(132,86,40,24,'#dfcdae')+text(192,101,'Aa · texture',12));
    if(slug==='scenarios')return frame([12,122,232].map((x,i)=>box(x,20,86,76,'#fff')+box(x+10,30,66,35)+text(x+12,83,['Context','Action','Consequence'][i],9)).join('')+text(104,64,'→')+text(214,64,'→')+text(64,118,'One situation, several possibilities',10));
    if(slug==='projections')return frame('<path d="M36 12V107H312" fill="none" stroke="#bac3d3"/><path d="M36 94L105 80L174 67" fill="none" stroke="#526a89" stroke-width="2"/><path d="M174 67L242 42L312 18M174 67L242 55L312 42M174 67L242 74L312 88" fill="none" stroke="#716ac0" stroke-width="2" stroke-dasharray="5 4"/>'+text(37,124,'Observed')+text(218,124,'Conditional paths'));
    if(slug==='rapid-prototyping')return frame([22,131,240].map((x,i)=>box(x,13,68,103,'#fff')+box(x+7,21,54,13)+line(x+8,43,44)+line(x+8,51,36)+box(x+8,62,52,24,i===2?'#dcebdc':'#e6e8f3')+line(x+8,96,35)).join('')+text(103,69,'→')+text(212,69,'→'));
    if(slug==='iterative-design')return frame('<path d="M77 61Q165 -7 253 61Q165 131 77 61" fill="none" stroke="#aaa6d3" stroke-width="2"/>'+[[42,45,'Make'],[138,13,'Test'],[234,45,'Learn'],[138,89,'Revise']].map(([x,y,label])=>box(x,y,64,25,'#e4e4f6')+text(x+12,y+17,label)).join(''));
    if(slug==='comprehension-testing')return frame(box(21,21,173,77,'#fff')+text(34,43,'“Request sent”',13)+line(34,57,134)+line(34,67,105)+box(213,33,98,65,'#e0ebe3')+text(225,55,'What does')+text(225,71,'that mean?')+text(71,120,'Intended meaning ↔ interpretation',10));
    return frame(box(25,35,80,50)+box(125,35,80,50,'#e0ebe3')+box(225,35,80,50)+text(39,65,'Frame')+text(139,65,'Explore')+text(240,65,'Reflect')+text(109,65,'→')+text(209,65,'→'));
  }
};
