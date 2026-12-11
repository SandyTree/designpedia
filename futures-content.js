(() => {
  const coneSource=['Joseph Voros: The Futures Cone, use and history','https://thevoroscope.com/2017/02/24/the-futures-cone-use-and-history/'];
  const toolkit=['Government Office for Science: The Futures Toolkit','https://www.gov.uk/government/publications/futures-toolkit-for-policy-makers-and-analysts/the-futures-toolkit-html'];
  const triangleSource=['Sohail Inayatullah: Six pillars: futures thinking for transforming','https://www.metafuture.org/library1/FuturesStudies/Six-pillars-Foresight-2008.pdf'];
  const entries=[
    {slug:'futures-cone',title:'Futures cone',glyph:'projection',aliases:['cone of possibilities','possible plausible probable preferable','future cone'],
      definition:'The futures cone visualises alternative futures extending from the present. It distinguishes judgements about possibility and plausibility from preferences about what should happen.',
      overview:'Versions of the cone differ. This teaching version shows possible, plausible, and probable futures, with preferable futures as an independent overlay rather than the innermost band.',
      use:['Opening up alternatives beyond a single business-as-usual projection.','Discussing the assumptions and values behind a team’s view of the future.'],
      steps:[['Define the subject and horizon','Choose what future you are discussing and whose perspectives are included.'],['Explore and explain alternatives','Place ideas provisionally and explain the knowledge, trends, and assumptions behind each judgement.'],['Discuss preferences separately','Ask preferable for whom, and at whose cost. Compare desirable futures with those considered likely.']],
      limit:'This diagram does not assign probabilities, predict events, or measure how many futures exist. Its geometry is illustrative. Categories are present-day judgements that can change.',
      related:['scenarios','projections','futures-wheel','futures-triangle'],sources:[coneSource,toolkit],reading:'reading-futures-cone'},
    {slug:'futures-wheel',title:'Futures wheel',glyph:'scenario',aliases:['consequence wheel','consequences wheel','impact wheel'],
      definition:'A futures wheel explores the possible consequences of a change, connecting immediate effects with further effects that might follow.',
      overview:'Start with a change in the centre, then distinguish direct consequences from subsequent ones. The connections are proposed causal relationships to examine, not established findings.',
      use:['Looking beyond immediate benefits to unintended consequences.','Making assumptions about chains of effects visible for discussion.'],
      steps:[['Choose a specific change','State the event, decision, or trend clearly enough that the group is exploring the same thing.'],['Trace successive effects','Explore direct impacts, then what might follow from each. Include benefits, harms, different stakeholders, and feedback.'],['Review the links','Record contested connections, identify evidence needs, and compare perspectives before using the map for decisions.']],
      limit:'A neat wheel can make speculation look certain. Neither the number of branches nor the distance from the centre establishes likelihood or time to impact.',
      related:['futures-cone','futures-triangle','scenarios','assumption-mapping'],sources:[toolkit],reading:'reading-futures-toolkit'},
    {slug:'futures-triangle',title:'Futures triangle',glyph:'journey',aliases:['future triangle','push pull weight','weight of history'],
      definition:'The futures triangle examines the interaction between the pull of imagined futures, the push of present change, and the weight of past structures and habits.',
      overview:'Sohail Inayatullah’s futures triangle provides a way to discuss different forces shaping plausible futures. It brings aspirations and historical constraints into the same conversation as current trends.',
      use:['Examining why a desired change may be difficult to realise.','Preparing richer scenarios by considering aspiration, momentum, and inherited constraints.'],
      steps:[['Name the future under discussion','Agree on the issue and include people affected by its development.'],['Map three kinds of force','Describe images that attract, present drivers that push, and historical structures or habits that constrain.'],['Examine the tensions','Ask where forces reinforce or conflict, whose future is represented, and what assumptions require further work.']],
      limit:'The triangle organises interpretation; it does not calculate the balance of forces or identify a single inevitable future. Different groups may map the same issue differently.',
      related:['futures-cone','futures-wheel','scenarios','assumptions'],sources:[triangleSource],reading:'reading-six-pillars'}
  ];
  for(const {overview,use,steps,limit,reading,...entry} of entries){
    window.Designpedia.articles.push({...entry,collection:'Methods & techniques',entryType:'Technique',kind:'futures',category:'Futures & strategy',description:entry.definition,checked:'11 December 2026',readingSlug:reading,
      sections:[{id:'overview',title:'At a glance',paragraphs:[overview],paragraphRefs:{0:[1]}},{id:'when-to-use',title:'When it helps',bullets:use},{id:'how-to',title:'How to use it',items:steps},{id:'limits',title:'Limits & evidence',paragraphs:[limit]}]});
  }
  const photos={
    assumptions:{author:'nedimshoots',url:'https://unsplash.com/photos/a-person-writing-on-a-notebook-with-a-pen-6CQy1skIbRs',alt:'A hand writing notes on squared paper.'},
    hypotheses:{author:'Calum MacAulay',url:'https://unsplash.com/photos/person-writing-on-notepad-CxYHfBkC0vs',alt:'A person writing in an open notebook.'},
    validation:{author:'National Cancer Institute',url:'https://unsplash.com/photos/man-in-white-dress-shirt-sitting-on-blue-office-rolling-chair-pzhmgzgL1Sk',alt:'A researcher examining a sample through a microscope.'}
  };
  for(const [slug,photo] of Object.entries(photos))window.Designpedia.articles.find(a=>a.slug===slug).photo={...photo,src:'assets/photos/'+slug+'.jpg',license:'Unsplash License'};
})();
