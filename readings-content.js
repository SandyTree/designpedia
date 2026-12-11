(() => {
  const articles=window.Designpedia.articles;
  const existing=[...new Map(articles.flatMap(a=>a.readings||[]).map(r=>[r.url,r])).values()];
  const slugByTitle={'Testing Business Ideas':'reading-testing-business-ideas','Start with the most critical hypotheses':'reading-critical-hypotheses','Framework for Innovation':'reading-framework-for-innovation'};
  const extra=[
    {slug:'reading-design-methods',title:'Design Methods',author:'John Chris Jones',format:'Book',edition:'Second edition, 1992',url:'https://www.wiley.com/en-us/design-methods-2nd-edition-p-9780471284963',why:'A broad design-methodology reference covering ways to explore situations, generate ideas, structure problems, and evaluate choices.',related:['rapid-prototyping','iterative-design','assumptions'],scope:'This overview uses the publisher’s description and contents, not a full chapter-by-chapter review.'},
    {slug:'reading-service-design-methods',title:'This Is Service Design Methods',author:'Marc Stickdorn, Adam Lawrence, Markus Hormess & Jakob Schneider',format:'Book / method library',url:'https://www.thisisservicedesigndoing.com/methods',why:'A practical library spanning research, ideation, prototyping, and facilitation, with public method descriptions to explore.',related:['user-journeys','personas','moodboards','rapid-prototyping'],scope:'The companion library supplies individual methods; planning a complete process requires additional judgement and context.'},
    {slug:'reading-futures-cone',title:'The Futures Cone, use and history',author:'Joseph Voros',format:'Article',url:'https://thevoroscope.com/2017/02/24/the-futures-cone-use-and-history/',why:'Read the adapted model’s history and the distinctions between types of alternative futures, including the separate role of preference.',related:['futures-cone','scenarios','projections'],scope:'The taxonomy is a way to discuss judgements about futures, not a numerical forecasting model.'},
    {slug:'reading-futures-toolkit',title:'The Futures Toolkit',author:'Government Office for Science',format:'Guide',edition:'2024 edition',url:'https://www.gov.uk/government/publications/futures-toolkit-for-policy-makers-and-analysts/the-futures-toolkit-html',why:'A public guide to futures techniques, including scenarios, futures wheels, backcasting, and ways to combine tools.',related:['futures-wheel','futures-cone','scenarios'],scope:'Written for policymaking; adapt the facilitation, participants, and outcomes to your own design context.'},
    {slug:'reading-six-pillars',title:'Six pillars: futures thinking for transforming',author:'Sohail Inayatullah',format:'Journal article',edition:'foresight, 2008',url:'https://www.metafuture.org/library1/FuturesStudies/Six-pillars-Foresight-2008.pdf',why:'An author’s account of a wider foresight approach that includes the futures triangle and connections between several tools.',related:['futures-triangle','futures-cone','scenarios'],scope:'The triangle is one part of the paper’s wider approach. The page below is a reading guide, not a substitute for the original paper.'}
  ];
  for(const reading of existing)extra.unshift({...reading,slug:slugByTitle[reading.title],related:['assumptions','hypotheses','validation','iterative-design'],scope:reading.format==='Book'?'This overview is based on the publisher’s description and publicly available material; it is not a full-book review.':'Use this as a starting point and compare its terminology and scope with the linked Designpedia entries.'});
  for(const reading of extra){
    articles.push({slug:reading.slug,title:reading.title,author:reading.author,format:reading.format,edition:reading.edition||'',originalUrl:reading.url,collection:'Readings',entryType:reading.format,kind:'reading',glyph:'book',category:'Reading library',description:reading.why,definition:reading.why,aliases:[reading.author,reading.format],related:reading.related,sources:[[reading.author+': '+reading.title,reading.url]],checked:'11 December 2026',
      sections:[{id:'overview',title:'About this reading',paragraphs:[reading.why],paragraphRefs:{0:[1]}},{id:'read-with',title:'Questions to read with',bullets:['Which problem does this approach address, and what does it assume about the context?','What kind of evidence could support or challenge the claims you want to apply?','Which idea would you try in your project, and what would make you adapt it?']},{id:'scope',title:'Scope of this guide',paragraphs:[reading.scope]}]});
  }
  const byUrl=new Map(extra.map(r=>[r.url,r.slug]));
  for(const article of articles){
    if(article.readings)article.readings=article.readings.map(r=>({...r,slug:byUrl.get(r.url)}));
    if(article.readingSlug){const reading=articles.find(a=>a.slug===article.readingSlug);article.readings=[{slug:reading.slug,title:reading.title,author:reading.author,format:reading.format,url:reading.originalUrl,why:reading.description}];}
  }
  const visuals={
    'reading-testing-business-ideas':['testing-business-ideas.jpg','Book cover: Testing Business Ideas.','Cover photograph from Strategyzer.'],
    'reading-critical-hypotheses':['critical-hypotheses.jpg','The article’s photographed Think, Build, Measure, Learn diagram.','Original article illustration from Strategyzer.'],
    'reading-framework-for-innovation':['framework-for-innovation.png','Photograph of the Design Council Framework for Innovation poster.','Design Council publication image, CC BY 4.0.'],
    'reading-design-methods':['design-methods.jpg','Book cover: John Chris Jones, Design Methods, second edition.','Cover image from Wiley.'],
    'reading-service-design-methods':['service-design-methods-cover.jpg','Book cover: This Is Service Design Methods.','Cover image from O’Reilly.'],
    'reading-futures-cone':['futures-cone.png','Joseph Voros’s original Futures Cone illustration.','Original article illustration: Joseph Voros / The Voroscope.'],
    'reading-futures-toolkit':['futures-toolkit.jpg','Cover of the 2024 Futures Toolkit.','Cover rendered from the official Government Office for Science PDF.'],
    'reading-six-pillars':['six-pillars.jpg','Figure 1: The futures triangle, from Six pillars.','Figure 1 from Sohail Inayatullah’s paper, printed page 8.']
  };
  for(const [slug,[file,alt,caption]] of Object.entries(visuals)){const article=articles.find(a=>a.slug===slug);article.visual={src:'assets/readings/'+file,alt,caption,url:article.originalUrl};}
})();
