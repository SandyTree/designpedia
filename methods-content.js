/* Methods, concepts, and processes share the encyclopedia's article renderer. */
(() => {
  const sources={
    journey:['NN/g: Journey Mapping 101','https://www.nngroup.com/articles/journey-mapping-101/'],
    persona:['NN/g: Personas study guide','https://www.nngroup.com/articles/personas-study-guide/'],
    mood:['NN/g: Mood boards in UX','https://www.nngroup.com/articles/mood-boards/'],
    scenario:['NN/g: Scenario mapping','https://www.nngroup.com/articles/scenario-mapping-personas/'],
    futures:['Government Office for Science: Futures Toolkit','https://www.gov.uk/government/publications/futures-toolkit-for-policy-makers-and-analysts/the-futures-toolkit-html'],
    projection:['ONS: Household projections quality and methodology','https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/methodologies/householdprojectionsinenglandqmi'],
    prototype:['GOV.UK: Making prototypes','https://www.gov.uk/service-manual/design/making-prototypes'],
    iteration:['GOV.UK: Iterate and improve frequently','https://www.gov.uk/service-manual/service-standard/point-8-iterate-and-improve-frequently'],
    comprehension:['Intuit Content Design: Content testing','https://contentdesign.intuit.com/foundations/content-testing/'],
    needs:['GOV.UK: Understand users and their needs','https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs'],
    mapping:['Agility.ac: What is assumption mapping?','https://agility.ac/frequent-agile-questions/what-is-assumption-mapping-a-strategic-tool-for-product-leaders']
  };
  const entries=[
    {
      slug:'user-journeys',title:'User journeys',category:'Research & synthesis',glyph:'journey',aliases:['journey mapping','customer journey','experience map'],
      definition:'A user journey describes how someone pursues a goal across time and touchpoints. A journey map makes that experience visible, including actions, difficulties, and opportunities.',
      overview:'A journey connects actions with context and experience. It helps a team see the wider goal beyond an isolated screen.',
      use:['Understanding handoffs across channels or teams.','Finding moments where a person needs information, reassurance, or support.'],
      steps:[['Set the scope','Name the person, goal, start, and end. Keep different goals or substantially different experiences separate.'],['Map what you know','Arrange actions and touchpoints, attach evidence, and mark inferred thoughts or feelings as assumptions.'],['Choose a next investigation','Identify a consequential gap and decide what research would resolve it.']],
      limit:'An imagined future journey is a proposal. Do not present it as an observed current experience. A service blueprint adds backstage operations; it is a different artefact.',
      related:['personas','scenarios','assumptions'],refs:['journey'],
      variants:[
        ['current','Current journey','Reschedule a workshop','Find the confirmation → call the organiser → wait → agree another date.',[['Friction','The person cannot see alternative dates before calling.'],['Evidence status','Illustrative experience, not a research finding.'],['Next question','Where do real participants get stuck?']]],
        ['future','Proposed journey','A self-service alternative','Open confirmation → compare dates → select → receive confirmation.',[['Opportunity','Make availability visible before committing.'],['Evidence status','A design proposal, not an observed improvement.'],['Next question','Can participants change dates without help?']]],
        ['exception','Interrupted journey','No suitable dates remain','Look for alternatives → find none → request support → await a reply.',[['Risk','A dead end transfers the work to another channel.'],['Opportunity','Explain the fallback and expected response time.'],['Next question','What help do people need when the happy path fails?']]]
      ]
    },
    {
      slug:'personas',title:'Personas',category:'Research & synthesis',glyph:'persona',aliases:['persona','proto-persona','user archetype'],
      definition:'A persona represents a meaningful pattern of user goals, behaviours, and circumstances in a memorable form. Its usefulness depends on the evidence behind it and the decisions it informs.',
      overview:'Personas communicate a view of an audience. Research-based personas and assumption-based proto-personas need different evidence labels.',
      use:['Keeping relevant needs visible during design decisions.','Comparing how different circumstances affect the same task.'],
      steps:[['Identify meaningful differences','Look for patterns in goals, behaviour, constraints, and support needs. Avoid decorative demographic detail.'],['Connect claims to evidence','Record which research supports each characteristic and where uncertainty remains.'],['Use and revise','Apply the persona to a concrete decision and revisit it when new evidence changes the picture.']],
      limit:'A fictional name does not turn guesses into research. Personas do not replace contact with actual people or establish how common a need is.',
      related:['user-journeys','scenarios','assumptions'],refs:['persona'],
      variants:[
        ['proto','Proto-persona','The time-constrained organiser','Needs to coordinate a workshop while managing several other tasks.',[['Basis','Team assumptions, made explicit.'],['Constraint','May use a phone between other activities.'],['Next research','Observe how organisers actually plan and reschedule.']]],
        ['qualitative','Research-based structure','Goals, behaviour, context','A qualitative persona groups recurring patterns found in research.',[['Evidence field','Link each claim to interviews or observations.'],['Decision field','Explain which design choice the pattern affects.'],['Example status','Template only; no participant findings supplied.']]],
        ['archetype','Archetype view','Coordination under time pressure','Describe the behaviour pattern without an invented biography.',[['Emphasis','Goals and constraints rather than a fictional portrait.'],['Use','Compare needs across similar contexts.'],['Example status','Illustrative pattern, not a validated audience segment.']]]
      ]
    },
    {
      slug:'moodboards',title:'Moodboards',category:'Ideation & making',glyph:'moodboard',aliases:['mood board','visual direction','inspiration board'],
      definition:'A moodboard gathers visual or sensory references to explore and communicate a direction. It connects qualities such as tone, material, colour, or composition before a finished design is fixed.',
      overview:'A moodboard makes an intended atmosphere discussable. Several distinct boards can expose differences that words alone leave ambiguous.',
      use:['Exploring a visual or material direction early.','Aligning interpretations of tone before making detailed artefacts.'],
      steps:[['Name the intention','Choose a few specific qualities and the audience or situation they should serve.'],['Collect and credit','Gather relevant references, keep creator and source information, and explain the quality each contributes.'],['Translate into decisions','Compare directions and test how the chosen qualities work in an actual artefact.']],
      limit:'A board is a direction, not a specification or proof of usability. The demonstration uses original colour, type, and texture studies rather than a complete reference-image collection.',
      related:['scenarios','rapid-prototyping','iterative-design'],refs:['mood'],
      variants:[
        ['quiet','Quiet / tactile','A calm reading space','Soft contrast, paper-like texture, deliberate typography.',[['Palette','Warm paper, forest ink, muted sage.'],['Composition','Space around a few meaningful elements.'],['Test in context','Can long passages remain comfortable and legible?']]],
        ['bold','Bold / graphic','An energetic workshop identity','High contrast, strong blocks, and direct language.',[['Palette','Violet, warm yellow, dark ink.'],['Composition','Large type and clear geometric divisions.'],['Test in context','Does the energy help orientation or compete with it?']]],
        ['technical','Precise / systematic','A dependable planning tool','Cool surfaces, repeated units, and explicit structure.',[['Palette','Pale blue, graphite, restrained blue accents.'],['Composition','A grid and consistent information hierarchy.'],['Test in context','Does the structure support the actual planning task?']]]
      ]
    },
    {
      slug:'scenarios',title:'Scenarios',category:'Futures & strategy',glyph:'scenario',aliases:['scenario','future scenarios','use scenario','task scenario','scenario planning','scenario mapping'],
      definition:'A scenario describes a situation and a possible sequence of events. Designers use scenarios to explore use, prepare tasks, and consider how an idea might work under different conditions.',
      overview:'Use scenarios explore people acting in context. Future scenarios explore alternative conditions over a chosen horizon. A future scenario is not a prediction.',
      use:['Exploring a proposed experience from someone’s point of view.','Stress-testing an idea against exceptions or different future conditions.'],
      steps:[['Set the purpose','Choose whether you are describing existing use, exploring an idea, preparing a task, or considering alternative futures.'],['Specify the situation','Name the actor, goal, trigger, context, and constraints. For future scenarios, state the horizon and drivers.'],['Explore consequences','Ask what changes, who is affected, and what the design needs to accommodate. Compare more than one plausible situation.']],
      limit:'A vivid story is not evidence that events will happen. Keep speculative conditions visible, and avoid task scenarios that tell participants exactly how to use the interface.',
      related:['user-journeys','personas','projections','rapid-prototyping'],refs:['scenario','futures'],
      variants:[
        ['use','Use scenario','A participant needs another date','A shift changes unexpectedly. The participant needs to reschedule a booked workshop using their phone.',[['Goal','Keep a place without making a phone call.'],['Constraint','Limited time and a small screen.'],['Design question','What information is needed before choosing?']]],
        ['exception','Exception scenario','Connectivity fails midway','The participant selects a new date, but loses the connection before seeing confirmation.',[['Uncertainty','Was the change saved?'],['Design question','How can they recover without creating a duplicate?'],['Boundary','This story identifies a risk; it does not measure its frequency.']]],
        ['future','Future scenario','A more distributed learning service','In one possible future, local workshops share capacity across several providers.',[['Horizon','Five years; an illustrative choice, not a forecast.'],['Driver','Interoperable booking and shared capacity.'],['Design question','Which parts still work when providers and rules differ?']]]
      ]
    },
    {
      slug:'projections',title:'Projections',category:'Futures & strategy',glyph:'projection',aliases:['projection','extrapolation','trend projection','conditional estimate'],
      definition:'A projection estimates what follows if stated assumptions hold. It makes the consequences of those assumptions visible over a defined horizon.',
      overview:'A conditional numerical projection can compare the effects of different inputs. ONS population methodology provides a concrete example of projections that depend on assumptions and differ from forecasts.',
      use:['Exploring capacity or resource implications of a proposed service.','Comparing outcomes when an input or trend changes.'],
      steps:[['State the model','Define the starting value, units, time steps, and relationship between inputs and outputs.'],['Vary assumptions','Compare alternatives and identify which assumptions matter most. Label model choices and omitted factors.'],['Review against reality','Check the inputs and revise the model when observed conditions differ.']],
      limit:'The example is a simple linear teaching model, not a demand forecast or confidence interval. A scenario supplies a wider situation; a projection calculates consequences within assumptions. Here “projections” means conditional estimates, not spatial or image projection.',
      related:['scenarios','assumptions','assumption-mapping'],refs:['projection'],variants:[]
    },
    {
      slug:'rapid-prototyping',title:'Rapid prototyping',category:'Ideation & making',glyph:'prototype',aliases:['prototype','paper prototyping','low fidelity','interactive prototype'],
      definition:'Rapid prototyping makes a quick representation of an idea so that a specific question can be explored before investing in a finished implementation.',
      overview:'A prototype can range from a rough sketch to realistic interactions. Choose the representation around the question rather than assuming more polish is always better.',
      use:['Comparing alternatives before committing to production.','Making an idea concrete enough to discuss or test.'],
      steps:[['Choose the learning question','Identify the uncertain behaviour, concept, or experience.'],['Make the smallest useful representation','Include what the question requires and leave unrelated work out.'],['Try it and record the consequence','Observe what happens, capture limitations, then revise, compare, or discard.']],
      limit:'Rapid does not mean careless research. A prototype can reveal interaction difficulties without establishing demand, long-term use, or production reliability.',
      related:['iterative-design','hypotheses','comprehension-testing','moodboards'],refs:['prototype'],
      variants:[
        ['paper','Paper / sketch','Explore the sequence','Draw available dates, selection, and confirmation as separate cards.',[['Useful question','Which information belongs at each step?'],['Make','Rough cards with a facilitator changing the state.'],['Cannot establish','Realistic browser behaviour or actual service performance.']]],
        ['clickable','Clickable flow','Explore navigation','Connect a few screens so a participant can choose and confirm a new date.',[['Useful question','Can the person follow the route unaided?'],['Make','A narrow path with realistic content.'],['Cannot establish','Whether the underlying booking can be processed.']]],
        ['coded','Coded interaction','Explore state and recovery','Build selection, an unavailable date, and an interrupted confirmation.',[['Useful question','Can a participant understand and recover from the error?'],['Make','A focused interactive slice with invented data.'],['Cannot establish','Production security, reliability, or scalability.']]]
      ]
    },
    {
      slug:'iterative-design',title:'Iterative design',collection:'Processes',entryType:'Process',category:'Design process',glyph:'iteration',aliases:['iterations','iteration','iterative process','test and learn'],
      definition:'Iterative design revisits an idea through cycles of making, examining evidence, and revising. Each cycle should change what the team understands or what the design does.',
      overview:'Iteration can continue after a service launches. Improvement needs evidence and capacity to change, rather than treating delivery as the end of learning.',
      use:['Refining a design as research reveals issues.','Responding to changing circumstances after launch.'],
      steps:[['Frame a question','State what this cycle should resolve and what would count as a useful outcome.'],['Make and examine','Produce a version and use a suitable evaluation method. Record observations separately from interpretation.'],['Decide and carry learning forward','Explain what changed, why, and what remains uncertain. Stop or change direction when another revision will not answer the question.']],
      limit:'Repeated polishing is not automatically learning. A new version number does not prove improvement, and a loop is not a requirement to keep revising indefinitely.',
      related:['rapid-prototyping','hypotheses','comprehension-testing'],refs:['iteration'],
      variants:[
        ['one','Cycle 1','Make the uncertainty visible','Question: can people tell whether a date has been changed?', [['Make','A confirmation screen.'],['Illustrative observation','The sample response describes a request, not a confirmed change.'],['Decision','Clarify the status and test the distinction again.']]],
        ['two','Cycle 2','Revise the mechanism','Question: does the new status message explain what happens next?', [['Make','Separate “request sent” from “booking changed”.'],['Illustrative observation','The sample response notices that approval is still needed.'],['Decision','Retest with relevant participants; this is not a measured result.']]],
        ['three','Cycle 3','Check the broader task','Question: can people recover if the new date is unavailable?', [['Make','An alternative-date and support route.'],['Evaluation','Observe the task, including errors and recovery.'],['Decision','Keep, revise, or replace the approach based on evidence.']]]
      ]
    },
    {
      slug:'comprehension-testing',title:'Comprehension testing',category:'Evaluation & learning',glyph:'comprehension',aliases:['comprehension tests','understanding test','content testing','teach back'],
      definition:'Comprehension testing investigates how people interpret information, labels, or representations. It compares their understanding with the meaning the design is intended to communicate.',
      overview:'Ask people to explain meaning or expected consequences in their own words. This investigates understanding; liking a design or completing a task answers different questions.',
      use:['Checking whether a message communicates status or next steps.','Investigating interpretations of diagrams, terminology, or instructions.'],
      steps:[['Define intended meaning','Write down the key ideas and consequential misunderstandings before testing.'],['Use neutral prompts','Show the material in context and ask what it means or what the person expects next. Avoid teaching the answer.'],['Compare interpretations','Record the response, compare it with intended meaning, and investigate why misunderstandings occur.']],
      limit:'A correct answer to one prompt does not validate an entire experience. This example reveals a comparison rubric; it does not grade free text automatically or claim participant findings.',
      related:['hypotheses','rapid-prototyping','iterative-design'],refs:['comprehension'],
      variants:[
        ['message','Status message','“Your change request has been sent.”','Prompt: what do you think has happened, and what happens next?', [['Intended meaning','The request was submitted; the booking is not yet changed.'],['Watch for','Believing the new date is already confirmed.'],['Follow-up','What in the message led you to that interpretation?']]],
        ['label','Action label','“Reserve this date”','Prompt: what would you expect after selecting this?', [['Intended meaning','For this example, a temporary hold is created, not a paid booking.'],['Watch for','Assuming payment or final confirmation.'],['Follow-up','Which wording would explain the actual commitment?']]],
        ['diagram','Diagram','A filled segment in a learning timeline','Prompt: what does the filled portion tell you?', [['Intended meaning','The corresponding activity is complete.'],['Watch for','Interpreting fill as elapsed time or an optional activity.'],['Follow-up','What cue would help distinguish those meanings?']]]
      ]
    },
    {
      slug:'hypotheses',title:'Hypotheses',entryType:'Concept',category:'Evaluation & learning',glyph:'hypothesis',aliases:['hypothesis','testable prediction','research hypothesis'],
      definition:'A hypothesis states an expectation that can be investigated. In design work, it connects a belief to an observable outcome under specified conditions.',
      overview:'Turn an important uncertainty into a question that evidence could challenge. Keep the prediction separate from the result and from the decision you make afterwards.',
      use:['Choosing what a prototype or research activity should investigate.','Agreeing in advance what evidence could change a design decision.'],
      steps:[['Start with a consequential belief','Name the assumption and why the design depends on it.'],['Specify an observable expectation','Describe who, in which situation, is expected to do or understand what.'],['Choose evidence and a response','Select a method that fits the claim. State what would support, weaken, or leave it unresolved.']],
      limit:'A numerical threshold is a decision aid, not a guarantee of statistical validity. One favourable observation does not prove a broad claim; ability in a prototype does not establish real-world adoption.',
      related:['assumptions','assumption-mapping','comprehension-testing','rapid-prototyping'],refs:['needs'],
      variants:[
        ['understand','Understanding','Will the status distinction be understood?','After reading the message, participants will explain that a request is pending rather than confirmed.', [['Method','Comprehension test with a neutral explanation prompt.'],['Challenge','Responses describe a confirmed booking.'],['Decision','Revise the message and investigate the source of confusion.']]],
        ['use','Task performance','Can people change a date unaided?','In a realistic prototype task, participants will find an available alternative and submit the change without prompting.', [['Method','Observe the task with relevant participants.'],['Challenge','People cannot find dates or interpret the result.'],['Boundary','This does not show whether people will choose the service in daily life.']]],
        ['adopt','Adoption','Will people choose the new channel?','When both channels are available in a pilot, participants will choose self-service for suitable changes.', [['Method','A pilot with actual choices and clear eligibility.'],['Challenge','People continue to call despite being able to use the alternative.'],['Boundary','Investigate access, trust, and context rather than assuming a usability problem.']]]
      ]
    },
    {
      slug:'assumptions',title:'Assumptions',entryType:'Concept',category:'Evaluation & learning',glyph:'assumption',aliases:['assumption','untested belief','design assumption'],
      definition:'An assumption is a belief a decision relies on that has not been sufficiently established for that context. Making it explicit allows its consequences and evidence to be examined.',
      overview:'A team can depend on beliefs about needs, implementation, or sustainability without noticing them. Naming the belief makes it possible to decide whether to investigate it.',
      use:['Surfacing uncertainty before committing to a solution.','Separating established observations from interpretations and expectations.'],
      steps:[['Write the belief plainly','Use a specific statement instead of a vague concern.'],['Record evidence and consequences','Explain what currently supports it, what is unknown, and what changes if it is wrong.'],['Prioritise and investigate','Use assumption mapping when several beliefs compete for attention, then form a testable hypothesis.']],
      limit:'An assumption is not automatically false. Evidence can support it within one context while leaving another unresolved. Do not relabel a preference as a user need.',
      related:['hypotheses','assumption-mapping','personas'],refs:['mapping','needs'],
      variants:[
        ['desirability','Desirability','People want self-service rescheduling','The proposal relies on participants preferring to change suitable bookings themselves.', [['Current basis','A team belief; no research supplied.'],['If wrong','A usable tool may see little adoption.'],['Next investigation','Explore current behaviour and test choices in a pilot.']]],
        ['feasibility','Feasibility','Availability can be kept current','The proposal relies on providers sharing sufficiently up-to-date capacity.', [['Current basis','A technical assumption; not established here.'],['If wrong','People may select dates that cannot be booked.'],['Next investigation','A technical spike and an operational walkthrough.']]],
        ['viability','Viability','Support effort will remain sustainable','The proposal relies on the new channel not creating more costly exceptions.', [['Current basis','A business assumption; no measured costs supplied.'],['If wrong','The service may shift effort instead of reducing it.'],['Next investigation','A limited pilot that tracks exception work and support time.']]]
      ]
    },
    {
      slug:'assumption-mapping',title:'Assumption mapping',category:'Evaluation & learning',glyph:'mapping',aliases:['assumptions map','risk matrix','impact uncertainty matrix'],
      definition:'Assumption mapping compares beliefs by their consequences and uncertainty so that a team can choose what to investigate first.',
      overview:'In this version, impact increases upwards and uncertainty increases to the right. High-impact, high-uncertainty beliefs become candidates for early investigation.',
      use:['Prioritising research when many uncertainties compete for attention.','Connecting a risky belief to a specific hypothesis and suitable test.'],
      steps:[['List the dependencies','Surface beliefs about desirability, feasibility, and viability.'],['Place and discuss','Assess the impact if each belief is wrong and uncertainty given the available evidence. Record reasons for the placement.'],['Choose a test','Investigate a consequential uncertainty and update the map when evidence changes.']],
      limit:'The axes express judgements, not calculated probabilities. A high-priority marker does not tell you which test to run or eliminate ethical, access, and delivery constraints.',
      related:['assumptions','hypotheses','rapid-prototyping'],refs:['mapping'],variants:[]
    }
  ];
  entries.push({
    slug:'validation',title:'Validation',entryType:'Concept',category:'Evaluation & learning',glyph:'comprehension',aliases:['validate','design validation','evaluating hypotheses'],
    definition:'Validation evaluates whether evidence supports a specific claim or whether a design meets a defined need in a given context.',
    overview:'Choose the claim before choosing a test. Understanding a message, completing a task, and choosing to adopt a service call for different evidence.',
    use:['Connecting a hypothesis to a suitable evaluation method.','Making the scope and limits of a conclusion explicit.'],
    steps:[['Define the claim','Name the people, situation, expected outcome, and evidence that would challenge the expectation.'],['Match the method','Use comprehension testing for interpretation, task observation for interaction, and real-world trials for actual choices where appropriate.'],['Interpret and iterate','Record what the evidence supports, what it contradicts, and what remains unresolved. Use the findings to decide what to change.']],
    limit:'Validation is not a permanent stamp of approval. Evidence from one task, sample, or context cannot establish that an entire design works for everyone.',
    related:['assumptions','hypotheses','comprehension-testing','iterative-design','assumption-mapping'],refs:['needs','comprehension'],variants:[]
  });
  const recommended=[
    {title:'Testing Business Ideas',author:'David J. Bland & Alexander Osterwalder',format:'Book',url:'https://www.strategyzer.com/library/testing-business-ideas-book',why:'A practical companion for connecting assumptions and hypotheses to experiments. The book focuses on business ideas; adapt the methods to your design question.'},
    {title:'Start with the most critical hypotheses',author:'Strategyzer',format:'Article',url:'https://www.strategyzer.com/library/how-to-test-your-idea-start-with-the-most-critical-hypotheses',why:'A shorter starting point for choosing which uncertain beliefs to test first.'},
    {title:'Framework for Innovation',author:'Design Council',format:'Guide',url:'https://www.designcouncil.org.uk/resources/framework-for-innovation',why:'Places testing and iteration in the wider context of exploring and developing a design.'}
  ];
  for(const entry of entries){
    const {overview,use,steps,limit,refs,...article}=entry;
    article.collection??='Methods & techniques';article.entryType??='Method';article.kind='method';article.checked='11 December 2026';
    if(article.entryType==='Concept'){article.collection='Glossary';article.kind='concept';delete article.variants;}
    if(article.slug==='assumption-mapping')article.entryType='Technique';
    article.description=entry.definition;
    article.sections=[{id:'overview',title:'At a glance',paragraphs:[overview],paragraphRefs:{0:refs.map((_,i)=>i+1)}},{id:'when-to-use',title:'When it helps',bullets:use},{id:'how-to',title:'How to use it',items:steps},{id:'limits',title:'Limits & evidence',paragraphs:[limit]}];
    article.sources=refs.map(ref=>sources[ref]);
    if(article.kind==='concept'||['assumption-mapping','iterative-design'].includes(article.slug))article.readings=recommended;
    if(article.kind==='concept'){
      article.sections[1].title='Why it matters';article.sections[2].title='Reasoning with the concept';
      article.sources.push(['APA Dictionary: confirmation bias','https://dictionary.apa.org/confirmation-bias'],['NN/g: Mental models','https://www.nngroup.com/articles/mental-models/']);
      const biasRef=article.sources.length-1,modelRef=article.sources.length;
      article.sections.splice(3,0,{id:'psychology',title:'Connections to psychology',paragraphs:[
        'A mental model is a person’s understanding of how a system works. Assumptions can sit within that understanding; making a prediction explicit helps reveal what the person expects the system to do.',
        'Confirmation bias involves favouring evidence that fits an existing expectation while overlooking contradictory evidence. A useful research prompt is: what could we observe that would make us revise this belief?'
      ],paragraphRefs:{0:[modelRef],1:[biasRef]},note:'The diagram is an explanatory model of reasoning, not a psychological test or a claim that people always think in a fixed sequence.'});
    }
    window.Designpedia.articles.push(article);
  }
  const iteration=window.Designpedia.articles.find(a=>a.slug==='iterative-design');
  iteration.related.push('validation','assumptions');
  iteration.sources.push(['Movieclips: A New Tail — How to Train Your Dragon (2010)','https://www.youtube.com/watch?v=jFQUE_6Zhn0'],['Movieclips: Learning to Fly — How to Train Your Dragon (2010)','https://www.youtube.com/watch?v=ZDyEERuK31Y']);
  iteration.sections.splice(1,0,{id:'film-example',title:'In film: designing with Toothless',film:true});
})();
