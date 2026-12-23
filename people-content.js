/* Models of people from psychology, ergonomics, sociology, anthropology, and intercultural studies, explained in our own words.
   Demos live in people-demos.js. The bands and questions below also drive the map entry. */
(() => {
  const {articles}=window.Designpedia;
  const pages={norman:'https://jnd.org/the-design-of-everyday-things-revised-and-expanded/',tck:'https://www.hachette.co.uk/titles/david-c-pollock/third-culture-kids/9781473657663',collide:'https://www.hachette.co.uk/titles/richard-lewis/when-cultures-collide/9781473684829'};
  const norman=chapter=>['Don Norman: The Design of Everyday Things, revised edition (2013), chapter '+chapter,pages.norman];
  const tck=where=>['Pollock, Van Reken & Pollock: Third Culture Kids, 3rd edition (2017), pp. '+where,pages.tck];
  const collide=where=>['Lewis: When Cultures Collide, 4th edition (2018), pp. '+where,pages.collide];
  const S={
    waits:['Nielsen Norman Group: website response times','https://www.nngroup.com/articles/website-response-times/'],
    flow:['Fong, Zaleski & Leach (2014): The challenge–skill balance and antecedents of flow, a meta-analysis, summary','https://instituteofcoaching.org/resources/challenge%E2%80%93skill-balance-and-antecedents-flow-meta-analytic-investigation'],
    helpless:['Maier & Seligman (2016): Learned helplessness at fifty, Psychological Review','https://pmc.ncbi.nlm.nih.gov/articles/PMC4920136'],
    cheese:['James Reason (2000): Human error, models and management, BMJ','https://pmc.ncbi.nlm.nih.gov/articles/PMC1117770'],
    proximity:['Nielsen Norman Group: proximity in visual design','https://www.nngroup.com/articles/gestalt-proximity/'],
    region:['Nielsen Norman Group: the principle of common region','https://www.nngroup.com/articles/common-region/'],
    needs:['Nielsen Norman Group: autonomy, relatedness, and competence in UX design','https://www.nngroup.com/articles/autonomy-relatedness-competence/'],
    sdt:['Ryan & Deci (2000): Self-determination theory, American Psychologist','https://pubmed.ncbi.nlm.nih.gov/11392867/'],
    cowan:['Cowan (2010): The magical mystery four, Current Directions in Psychological Science','https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034'],
    body:['EU-OSHA OSHwiki: anthropometry','https://oshwiki.osha.europa.eu/en/themes/anthropometry'],
    fitts:['Laws of UX: Fitts’s law','https://lawsofux.com/fittss-law/'],
    target:['W3C: understanding target size (minimum)','https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html'],
    stage:['Media Studies 101: dramaturgy (open textbook)','https://opentextbc.ca/mediastudies101/chapter/dramaturgy/'],
    norms:['Schultz and colleagues (2007): The constructive, destructive, and reconstructive power of social norms, Psychological Science','https://pubmed.ncbi.nlm.nih.gov/17576283/'],
    rites:['OpenStax, Introduction to Anthropology: rituals of transition and conformity','https://openstax.org/books/introduction-anthropology/pages/13-4-rituals-of-transition-and-conformity'],
    zones:['EBSCO Research Starters: proxemics','https://www.ebsco.com/research-starters/social-sciences-and-humanities/proxemics'],
    distance:['British Psychological Society: how preferred interpersonal distance varies across the world, on Sorokowska and colleagues (2017)','https://www.bps.org.uk/research-digest/youre-my-space-how-preferred-interpersonal-distance-varies-across-world'],
    geertz:['Clifford Geertz (1973): Thick description, reproduced by the ICANN Ombudsman','https://archive.icann.org/en/ombudsman/clifford-geertz.htm'],
    hall:['Global Marketing (open textbook): describing culture, Hall','https://ecampusontario.pressbooks.pub/globalmarketing/chapter/3-3-describing-culture-hall/'],
    context:['Kittler, Rygl & Mackinnon (2011): Beyond culture or beyond control?, International Journal of Cross Cultural Management','https://dspace.stir.ac.uk/handle/1893/3174'],
    lewis:['CrossCulture: the Lewis Model','https://www.crossculture.com/about-us/the-model/'],
    hofstede:['Geert Hofstede and Gert Jan Hofstede: the 6D model of national culture','https://geerthofstede.com/culture-geert-hofstede-gert-jan-hofstede/6d-model-of-national-culture/'],
    hofstedeLimits:['Simply Psychology: Hofstede’s cultural dimensions and their critics','https://www.simplypsychology.org/hofstedes-culture-dimensions-theory.html'],
    names:['W3C: personal names around the world','https://www.w3.org/International/questions/qa-personal-names']
  };
  const R={
    norman:{slug:'reading-everyday-things',title:'The Design of Everyday Things',author:'Don Norman',format:'Book',url:pages.norman,why:'The clearest route from psychology to everyday objects: doors, stoves, switches, and the errors they cause.'},
    tck:{slug:'reading-third-culture-kids',title:'Third Culture Kids',author:'David C. Pollock, Ruth E. Van Reken & Michael V. Pollock',format:'Book',url:pages.tck,why:'What growing up between cultures does to belonging, identity, and the word “home”.'},
    collide:{slug:'reading-when-cultures-collide',title:'When Cultures Collide',author:'Richard D. Lewis',format:'Book',url:pages.collide,why:'The source of the Lewis Model, with chapters on how meetings and leadership differ between countries.'}
  };
  const entry=({topic,overview,refs,when,use,limits,limitRefs,...rest})=>articles.push({kind:'people',category:topic,collection:'Glossary',entryType:'Model',checked:'23 December 2026',...rest,sections:[
    {id:'overview',title:'At a glance',paragraphs:overview,paragraphRefs:refs||{}},
    {id:'when-to-use',title:'Where it helps',bullets:when},
    {id:'decisions',title:'Use it in a design',items:use},
    {id:'limits',title:'Limits',bullets:limits,bulletRefs:limitRefs||{}}
  ]});
  const MIND='Psychology',BODY='Ergonomics',SOCIAL='People & society',CULTURE='Culture';

  entry({slug:'people-map',topic:MIND,title:'Map of ideas about people',glyph:'mapping',entryType:'Map',
    aliases:['psychology','sociology','anthropology','ergonomics','human factors','culture','models','overview','which model'],
    description:'Thirty ideas on one page, from the reach of an arm to the meaning of a greeting. Pick a problem and see which ones apply.',
    definition:'This map sorts ideas from the human sciences by scale: the body, the senses and mind, the people nearby, and the culture around them.',
    overview:['A design meets a person at several scales at once. A door handle can be too high, hard to notice, embarrassing to struggle with, and unfamiliar to visitors, and each of those problems belongs to a different science.','The four bands are our own way of sorting. They are a place to start looking, and the borders between them are soft.'],
    when:['Something goes wrong and you do not know what kind of problem it is.','Planning research, so that it covers more than usability.','Finding a word for something you have already noticed.'],
    use:[['Start from what you saw','Choose the problem that sounds closest to your observation, not the theory you like best.'],['Try one idea from another band','If the answer seems to be a bigger button, ask what a sociologist would say.'],['Read the limits','Each entry says how well supported the idea is. They are not equally solid.']],
    limits:['The selection follows three books and what designers commonly meet. It is not a survey of any of these sciences.','A model tells you where to look. Only the people you design for can tell you what is there.'],
    related:['assumption-mapping','action-cycle','cultural-iceberg'],sources:[norman('1–6'),tck('56–58'),collide('22–43')],readings:[R.norman,R.tck,R.collide]});

  /* The body */
  entry({slug:'body-percentiles',topic:BODY,title:'Design for a range of bodies',glyph:'ruler',entryType:'Principle',
    aliases:['anthropometry','percentile','average user','reach','clearance','ergonomics','human factors','body size','one size fits all'],
    description:'Move a shelf up and a beam down, and watch who is left out. The average person turns out to be a poor guide.',
    definition:'Anthropometry is the measurement of human bodies. Percentiles describe how many people a given measurement would suit.',
    overview:['Things to be reached are set by smaller people, commonly the 5th percentile. Things to pass through or under are set by larger people, commonly the 95th.','Designing for the average fails in both directions. A guard placed at average arm’s length lets about half the workforce reach the blade behind it.','Even a generous range leaves people out. Norman points out that the last few percent of a population are still millions of people.'],refs:{0:[1],1:[1],2:[2]},
    when:['Furniture, tools, handles, vehicles, clothing, and public space.','Handheld devices, where thumb reach decides what is easy.','Checking who a “standard” size was measured on.'],
    use:[['Ask: reach or clearance?','The answer tells you whether the smallest or the largest person sets the limit.'],['Adjust before you compromise','A chair that moves suits more people than a chair in the middle.'],['Look up your own population','Elbow height, for example, differs between countries, and between women and men.'],['Test with people at the edges','One short and one tall participant teach more than five of middle height.'],['Make it good for everyone','People avoid aids that mark them as weak. Norman’s example is a peeler made for hands with arthritis, and sold as simply a better peeler.']],
    limits:['Few people are average, or small, in every measurement at once. A 5th-percentile height does not come with a 5th-percentile arm.','Many published tables describe adults, workers, or soldiers, and leave out wheelchair users and children.','Many European standards do not say clearly where their body data comes from.'],limitRefs:{2:[1]},
    related:['pointing-distance','affordances-and-signifiers','personas'],sources:[S.body,norman('6')],readings:[R.norman]});

  entry({slug:'pointing-distance',topic:BODY,title:'Fitts’s law',glyph:'mouse-pointer-2',entryType:'Principle',
    aliases:['fitts law','target size','touch target','pointing','button size','ergonomics','movement time','tap target'],
    description:'Click a target and get your own time. Then make it small, or far away, and feel the difference in your hand.',
    definition:'Fitts’s law says that the time it takes to hit a target depends on how far away it is and how large it is.',
    overview:['Paul Fitts found in 1954 that movements take longer when the target is far away, and shorter when it is large. Fast movements to small targets also miss more often.','The law describes a hand and eye working together, so it holds for a mouse, a finger, and a light switch.','A minimum exists on the web. WCAG 2.2 asks for targets of at least 24 by 24 CSS pixels at level AA, or enough space around smaller ones.'],refs:{0:[1],2:[2]},
    when:['Sizing and placing the button people use most.','Touch screens, cars, kitchens, and anywhere hands are busy or cold.','Keeping a dangerous control out of easy reach.'],
    use:[['Make the common action big and near','Put it where the hand already is.'],['Extend the target beyond the picture','A small icon can have a large invisible area around it.'],['Give neighbours space','A miss should land on nothing, not on “Delete”.'],['Use difficulty on purpose','A small, distant control suits an action that should be rare.']],
    limits:['It predicts the movement, and not the time spent finding or choosing the target.','Bigger is not free. Every large button pushes something else further away.','Averages hide tremor, limited movement, and one-handed use. Test with people who have them.'],
    related:['body-percentiles','perceptual-grouping','slips-and-mistakes'],sources:[S.fitts,S.target]});

  /* Senses and mind */
  entry({slug:'perceptual-grouping',topic:MIND,title:'Gestalt grouping',glyph:'grid',entryType:'Principle',
    aliases:['gestalt','proximity','similarity','common region','connectedness','perception','visual grouping','whitespace'],
    description:'Twenty-four identical dots. Change the spacing, colour, or background, and your eyes rearrange them before you can decide to.',
    definition:'Gestalt grouping describes how we see separate elements as belonging together when they are close, alike, enclosed, or connected.',
    overview:['Closeness is the everyday tool: items near each other are read as related, and empty space separates one group from the next.','Cues can compete. Closeness can overpower a shared colour or shape, and a visible boundary can overpower closeness.','The cues work on people before the words do. A label that sits nearer to the wrong field will be read with the wrong field.'],refs:{0:[1],1:[1,2]},
    when:['Forms, menus, cards, maps, and signs.','Working out why a clear layout is still misread.','Removing lines and boxes that space could replace.'],
    use:[['Space first','Set the distance inside a group clearly smaller than the distance between groups.'],['Add a boundary when space runs out','A light background is often enough.'],['Let the cues agree','Close, alike, and enclosed should all say the same thing.'],['Check the narrow screen','Groups that work in columns can fall apart when they stack.']],
    limits:['The principles describe tendencies. They do not say how strong each cue will be in your layout.','Colour alone is not a safe grouping cue, since not everyone sees the difference.'],
    related:['natural-mapping','layout-types','memory-in-the-world'],sources:[S.proximity,S.region]});

  entry({slug:'affordances-and-signifiers',topic:MIND,title:'Affordances & signifiers',glyph:'door',entryType:'Concept',
    aliases:['affordance','signifier','norman door','push pull','discoverability','gibson','perceived affordance','feedforward'],
    description:'A door, four kinds of hardware, and one question: push or pull? See when the object answers and when it lies.',
    definition:'An affordance is something a person can do with an object. A signifier is a sign of what to do, and where.',
    overview:['An affordance is a relationship and not a property. A chair affords lifting to someone strong enough to lift it, and not to a small child.','The idea comes from the psychologist J. J. Gibson. When designers began to say “affordance” about every arrow and highlight, Norman offered another word for the visible part: signifier.','Signifiers can be accidental. A worn path across the grass tells you where people walk, although nobody designed it.'],refs:{0:[1],1:[1],2:[1]},
    when:['People hesitate, or try the wrong thing first.','A flat interface where buttons look like text.','Reviewing an object that needs a printed instruction.'],
    use:[['List what is possible, then what is visible','The gap between the lists is your work.'],['Let the shape speak','A flat plate can only be pushed. A handle invites a pull.'],['Remove false signs','A handle on a push door is worse than no handle.'],['Treat a sticker as a symptom','If someone has taped up “PUSH”, the object has failed to say it.']],
    limits:['Reading a signifier is partly learned. A symbol that is obvious to you may mean nothing elsewhere.','Gibson and Norman use “affordance” differently, so say which meaning you intend.'],
    related:['constraints','natural-mapping','action-cycle'],sources:[norman('1'),norman('4')],readings:[R.norman]});

  entry({slug:'natural-mapping',topic:MIND,title:'Natural mapping',glyph:'mapping',entryType:'Principle',
    aliases:['mapping','stove controls','light switches','control layout','spatial correspondence','norman'],
    description:'Light the burner under the pot. Try it with knobs in a row, then with knobs arranged like the burners.',
    definition:'Mapping is the relationship between controls and what they control. It is natural when the layout itself tells you which is which.',
    overview:['Four burners in a square and four knobs in a row leave people guessing, because nothing links the two arrangements. Arrange the knobs like the burners, and the labels become unnecessary.','Norman ranks the options: a control on the thing itself is best, a control close to it is next, and a control in the same arrangement comes third.','Some mappings feel natural only within a culture, such as which way time runs along a line.'],refs:{0:[1],1:[1],2:[1]},
    when:['Several similar controls act on several similar things.','Remote controls, dashboards, lighting, and settings pages.','People use a control daily and still get it wrong.'],
    use:[['Copy the arrangement','Lay the controls out as the objects are laid out.'],['Match direction','Up for more, left for left, clockwise for a right turn.'],['Move the control closer','Editing a title in place needs no mapping at all.'],['Test without labels','If people succeed, the mapping works. Then add the labels anyway.']],
    limits:['Physical space, safety, and cost can rule out the best arrangement. Stove controls should not sit between hot pans.','A layout cannot help people who do not see it. Give every control a name as well.'],
    related:['affordances-and-signifiers','perceptual-grouping','time-across-cultures'],sources:[norman('3')],readings:[R.norman]});

  entry({slug:'feedback',topic:MIND,title:'Feedback',glyph:'activity',entryType:'Principle',
    aliases:['system status','response time','confirmation','acknowledgement','progress indicator','beep','loading','visibility of system status'],
    description:'Press the button on four kettles. One says nothing, one answers late, one is clear, and one will not stop talking.',
    definition:'Feedback tells a person that an action was received, and what came of it.',
    overview:['Good feedback is immediate and says what happened. A light that only shows “something” leaves people guessing.','Without an answer, people press again. That is why lift buttons are pushed five times, and why orders are sent twice.','Too much is also a failure. Norman compares it to a passenger who comments on every turn: soon nobody listens, even when it matters.'],refs:{0:[1],1:[1],2:[1]},
    when:['Buttons, payments, uploads, and anything that takes time.','Machines whose work cannot be seen or heard.','Rooms full of devices that all beep.'],
    use:[['Answer at once, finish later','About 0.1 seconds feels instant, and after 1 second people notice the wait. After about 10 seconds their minds wander.'],['Say what, not only that','“Saved to Drafts” beats a green tick.'],['Rank the messages','A finished wash can whisper. A gas leak cannot.'],['Use more than one sense','A sound helps someone looking away, and a light helps someone who cannot hear it.']],
    limits:['The time limits are rules of thumb for screens.','Feedback comes after the action. It cannot tell people what to do before it.'],limitRefs:{0:[2]},
    related:['affordances-and-signifiers','action-cycle','learned-helplessness'],sources:[norman('1'),S.waits],readings:[R.norman]});

  entry({slug:'mental-models',topic:MIND,title:'Mental models',glyph:'brain',entryType:'Concept',
    aliases:['conceptual model','system image','folk theory','thermostat','understanding','user model'],
    description:'You are cold and in a hurry. Does turning the thermostat to 30 help? Compare what many people imagine with what the heater does.',
    definition:'A mental model is a person’s own explanation of how something works. It can be simple, and even wrong, and still guide what they do.',
    overview:['Many people treat a thermostat as a tap: turn it further and more heat comes out. Most home heaters are either on or off, so a higher setting does not warm the room faster. It only overshoots.','People build these explanations from what they can see. The designer’s model never reaches them directly. It has to travel through the product, its words, and its behaviour.','A model does not need to be true to be useful. Folders on a computer are a story, and a good one until the network connection drops.'],refs:{0:[1],1:[2],2:[2]},
    when:['People use a product in a way that seems irrational.','Explaining something invisible, such as syncing, privacy, or prices.','Choosing a metaphor.'],
    use:[['Ask people to explain it','“What do you think happens when you press this?” reveals more than “Is this clear?”'],['Show the state','Current temperature, target, and expected time tell the true story together.'],['Choose a metaphor and learn where it breaks','Then explain that point openly.'],['Correct the picture, not the person','A wrong model usually had a reason.']],
    limits:['You cannot see a mental model. You infer it from what people say and do, and they may invent an explanation when asked.','One person can hold several models that contradict each other.'],
    related:['action-cycle','assumptions','comprehension-testing'],sources:[norman('2'),norman('1')],readings:[R.norman]});

  entry({slug:'action-cycle',topic:MIND,title:'Seven stages of action',glyph:'iteration',entryType:'Model',
    aliases:['gulf of execution','gulf of evaluation','feedback','feedforward','action cycle','norman','usability','discoverability'],
    description:'Follow someone turning on a lamp in a hotel room, one stage at a time, and find where a design can lose them.',
    definition:'The seven stages describe any action as a loop: form a goal, plan, specify, and perform; then perceive, interpret, and compare.',
    overview:['The first half crosses a gulf of execution: how do I do this? The second half crosses a gulf of evaluation: what happened, and is it what I wanted?','Each stage is a question the design should answer. Hints before the action are feedforward, and signs after it are feedback.','People rarely think through every stage. The loop becomes visible when something is new, or when it breaks.'],refs:{0:[1],1:[1],2:[1]},
    when:['Working out exactly where a task fails.','Writing questions for a usability test.','Reviewing a product that does the right thing silently.'],
    use:[['Walk one task through all seven','Write what the person can see at each stage. An empty line is a finding.'],['Name the gulf','“They could not find it” and “they did not notice it worked” need different repairs.'],['Answer quickly','Norman finds a delay of even a tenth of a second disconcerting.'],['Ask why the goal is the goal','Nobody wants a lamp switched on. They want to read, or to feel safe.']],
    limits:['Norman calls it a simplification. Real activity has goals inside goals, interruptions, and opportunities nobody planned.','It describes one person and one device, so it says little about people acting together.'],limitRefs:{0:[1]},
    related:['slips-and-mistakes','mental-models','user-journeys'],sources:[norman('2'),norman('1')],readings:[R.norman]});

  entry({slug:'constraints',topic:MIND,title:'Constraints & forcing functions',glyph:'shapes',entryType:'Principle',
    aliases:['physical constraint','cultural constraint','semantic constraint','logical constraint','interlock','lock-in','lockout','poka-yoke','error prevention'],
    description:'Seven ways an object can stop you from getting it wrong, from the shape of a plug to a gate on the stairs.',
    definition:'Constraints are limits that narrow what can be done, so that the right action is the easy one to find.',
    overview:['Norman describes four kinds. Physical limits come from shape. Cultural limits come from convention. Semantic limits come from what makes sense, and logical limits from what is left.','A forcing function is the strong version: until one step is done, the next cannot happen. An interlock keeps the order right, a lock-in stops you leaving too early, and a lockout keeps you away from danger.','People disable what annoys them. A forcing function has to be worth its trouble, or someone will prop the door open.'],refs:{0:[1],1:[1],2:[1]},
    when:['Errors are dangerous, expensive, or hard to undo.','Assembly, connectors, medicine, and payments.','A form accepts answers that cannot be right.'],
    use:[['Make the limit visible first','A plug that only fits one way should look as if it only fits one way.'],['Use the mildest kind that works','A greyed-out date is kinder than an error message.'],['Put the goal last','A machine that returns the card before the cash prevents forgotten cards.'],['Check the convention','Red means stop on a road. It does not mean the same thing everywhere.']],
    limits:['Every constraint assumes you know the right action. People with unusual needs meet the walls first.','Conventions change, and cultural constraints change with them.'],limitRefs:{1:[1]},
    related:['slips-and-mistakes','affordances-and-signifiers','cultural-iceberg'],sources:[norman('4'),norman('5')],readings:[R.norman]});

  entry({slug:'slips-and-mistakes',topic:MIND,title:'Slips & mistakes',glyph:'x',entryType:'Model',
    aliases:['human error','slip','lapse','mode error','capture error','error prevention','undo','confirmation dialog'],
    description:'Six everyday errors, from milk in the cupboard to the wrong kind of fuel. Find where each one broke, and what would have helped.',
    definition:'A slip is the right plan carried out wrongly. A mistake is the wrong plan, carried out perfectly.',
    overview:['Slips come from inattention, so they happen more to experienced people, whose hands work without them. Mistakes come from a wrong rule, missing knowledge, or something forgotten.','The difference decides the repair. “Are you sure?” can catch a slip, because the person is surprised. It rarely catches a mistake, because the person is sure.','Serious accidents usually need several failures at once. The Swiss cheese model shows how they line up.'],refs:{0:[1],1:[1],2:[1]},
    when:['A report blames “user error”.','Choosing between undo, a warning, and a redesign.','Expert tools, where slips are common.'],
    use:[['Ask what they meant to do','If the intention was right, it was a slip.'],['For slips: difference and undo','Make neighbouring controls look and feel unlike each other, and let people go back.'],['For mistakes: better information','Show the situation, the consequence, and the reason.'],['Make modes loud, or remove them','The same button should not quietly mean two things.']],
    limits:['Many real errors are both at once.','People also break rules on purpose, often because the rule gets in the way of the work. That is a different problem.'],limitRefs:{0:[1],1:[1]},
    related:['swiss-cheese-model','constraints','memory-in-the-world'],sources:[norman('5')],readings:[R.norman]});

  entry({slug:'swiss-cheese-model',topic:MIND,title:'Swiss cheese model',glyph:'layers',entryType:'Model',
    aliases:['james reason','accident','root cause','defence in depth','layers of protection','latent conditions','resilience','safety','human error'],
    description:'Nine small troubles head for an accident. Add slices, shrink the holes, and count how many still get through.',
    definition:'James Reason’s model shows every safeguard as a slice of cheese with holes. An accident happens when the holes line up.',
    overview:['No safeguard is perfect. A checklist gets skipped, an alarm is off, and a colleague is tired. Usually the next slice stops what the last one let through.','So an accident rarely has one cause. Remove any one of the holes, and it would not have happened.','Reason separates two kinds of hole. Some are opened in the moment by the people at work. Others were left long before, by designers, managers, and rule writers, and wait.'],refs:{0:[2],1:[1],2:[2]},
    when:['Looking back at an incident without hunting for a culprit.','Medicine, transport, payments, and the deletion of data.','Deciding whether one more confirmation would help.'],
    use:[['Add a slice of a different kind','Two checks that fail for the same reason are one check.'],['Make the holes smaller','Better labels, fewer interruptions, and rest.'],['Look for the old holes','Ask what was already wrong last week.'],['Report the near misses','They show which slices have already been passed.']],
    limits:['It is a picture. It does not say what the holes are, or how likely they are to line up.','More slices can mean less care. When several people check the same thing, each may trust the others.'],limitRefs:{1:[1]},
    related:['slips-and-mistakes','constraints','feedback'],sources:[norman('5'),S.cheese],readings:[R.norman]});

  entry({slug:'learned-helplessness',topic:MIND,title:'Learned helplessness',glyph:'warning',entryType:'Concept',
    aliases:['self-blame','giving up','error message','user error','technophobia','i am bad with computers','seligman','taught helplessness','blame'],
    description:'The same form fails five times. Change what the message says, and see who gets the blame, and who tries again.',
    definition:'Learned helplessness is giving up after repeated failure, in the belief that nothing you do will help.',
    overview:['People tend to blame themselves when an everyday thing defeats them. A few failures become “I am no good with machines”, and they stop trying.','Norman adds that it can be taught. Unclear instructions and scolding messages, one after another, give a person good reason to expect failure.','Because people are ashamed, they do not complain. The designer never hears about it, and the fault stays.'],refs:{0:[1],1:[1],2:[1]},
    when:['Error messages, forms, and first use.','Mathematics, technology, and other subjects people say they “cannot do”.','Research in which participants apologise.'],
    use:[['Take the blame','Replace “invalid entry” with what the system needs, and an example.'],['Keep what they typed','Starting over is a punishment.'],['Give an early success','The first step should be one that nearly everyone completes.'],['Listen for “sorry”','When a participant apologises, you have found a design problem.']],
    limits:['The name is partly wrong. In 2016 two of its founders wrote that passivity is the default reaction to long trouble, and that what we learn is control.','The research began with animals and later turned to depression. Struggling with a printer is a much milder thing.'],limitRefs:{0:[2]},
    related:['three-needs','slips-and-mistakes','feedback'],sources:[norman('2'),S.helpless],readings:[R.norman]});

  entry({slug:'memory-in-the-world',topic:MIND,title:'Knowledge in the head & in the world',glyph:'library',entryType:'Concept',
    aliases:['working memory','short-term memory','chunking','recognition over recall','cognitive load','seven plus or minus two','magical number','reminder'],
    description:'Memorise a code, or keep it on the screen. A small test of how little fits in your head, and how much the world can hold for you.',
    definition:'Knowledge in the world is information you can see when you need it. Knowledge in the head has to be learned, kept, and found again.',
    overview:['Working memory is small. A review of the research puts it at about three to five meaningful chunks in young adults, when they cannot rehearse or group.','Norman suggests that designers assume five slots, each new item pushing another out. He says plainly that no researcher believes this model, and that it is still good enough to design with.','Each side has a price. Information in the world is easy at first and can become clutter. Information in the head is fast and tidy, once you have paid for learning it.'],refs:{0:[1],1:[2],2:[2]},
    when:['Codes, multi-step forms, and instructions on another page.','Choosing between visible menus and shortcuts.','Work that is often interrupted.'],
    use:[['Carry it for them','Show the order number on the page where it is needed.'],['Group long strings','Four groups of two are easier than eight digits, if the groups mean something.'],['Support the return','Show where people were, and what comes next.'],['Offer both','Visible commands for beginners, shortcuts for those who have learned them.']],
    limits:['“Seven, plus or minus two” is often quoted as a limit for menus. A visible menu does not have to be remembered, so the number does not apply.','Capacity varies with age, tiredness, stress, and familiarity.'],
    related:['perceptual-grouping','slips-and-mistakes','progressive-disclosure'],sources:[S.cowan,norman('3')],readings:[R.norman]});

  entry({slug:'levels-of-processing',topic:MIND,title:'Three levels of emotion',glyph:'layers',entryType:'Model',
    aliases:['visceral','behavioral','behavioural','reflective','emotional design','don norman','aesthetics','feelings'],
    description:'One teapot, three reactions: how it looks, how it pours, and what it reminds you of ten years later.',
    definition:'Norman’s model says we respond to things on three levels: visceral (at first sight), behavioural (in use), and reflective (in memory and meaning).',
    overview:['The visceral response is immediate and has nothing to do with whether the thing works. The behavioural level is about control: did it do what I expected?','The reflective level is slow and conscious. It holds pride, guilt, and stories, and it decides whether you recommend the thing.','The levels can disagree. A beautiful pot that drips may be loved in the shop, cursed in the kitchen, and kept for life because of who gave it.'],refs:{0:[1],1:[1]},
    when:['A product tests well and nobody loves it, or the other way round.','Discussing “feeling” without staying vague.','Gifts, heirlooms, uniforms, and souvenirs.'],
    use:[['Write one sentence per level','What should people feel at first sight, in use, and a year later?'],['Decide which level leads','A fire extinguisher and a wedding ring need different answers.'],['Test at three moments','Show it for a second, let them use it, then ask again next week.']],
    limits:['Norman himself calls it a gross oversimplification that is good enough to guide design.','He describes first reactions as the same for everybody. Taste is also learned, so check with the people you design for.'],limitRefs:{0:[1],1:[1]},
    related:['three-needs','moodboards','expressive-line'],sources:[norman('2')],readings:[R.norman]});

  entry({slug:'flow',topic:MIND,title:'Flow',glyph:'river',entryType:'Model',
    aliases:['csikszentmihalyi','challenge and skill','in the zone','difficulty curve','engagement','immersion','boredom','anxiety','game balance'],
    description:'Set the climber’s skill and the difficulty of the wall. Find the narrow path between bored and afraid.',
    definition:'Flow is complete absorption in a task that is just hard enough. Mihaly Csikszentmihalyi gave it the name.',
    overview:['In flow, people lose track of time and of what goes on around them. The task needs all their attention, and gives a steady stream of small answers.','Too hard, and it turns into frustration or worry. Too easy, and the mind leaves.','Skill grows, so the balance moves. What absorbed you last month may bore you today.'],refs:{0:[1],1:[1]},
    when:['Games, learning, instruments, and creative tools.','Work that people do for hours.','Finding out why beginners leave, or why experts do.'],
    use:[['Let the challenge follow the skill','Offer levels, or let people choose the next step.'],['Make the goal clear','People need to know what they are trying to do right now.'],['Do not interrupt','A pop-up costs more than the second it takes to close.'],['Leave a way out','Losing track of time is pleasant until the train has gone.']],
    limits:['Balance is only part of it. A review of 28 studies found a moderate link between balanced challenge and flow, with clear goals and a sense of control also important.','Absorption is not always good for people. Slot machines are absorbing too.'],limitRefs:{0:[2]},
    related:['three-needs','levels-of-processing','streaks'],sources:[norman('2'),S.flow],readings:[R.norman]});

  entry({slug:'three-needs',topic:MIND,title:'Autonomy, competence & relatedness',glyph:'streak',entryType:'Model',
    aliases:['self-determination theory','sdt','motivation','intrinsic motivation','gamification','deci','ryan','autonomy','engagement'],
    description:'Build a language app from three choices, and see which psychological need each one feeds or starves.',
    definition:'Self-determination theory proposes three basic needs behind lasting motivation: to choose for yourself, to feel capable, and to feel connected.',
    overview:['Autonomy is acting in line with your own priorities. Competence is being able to succeed. Relatedness is feeling understood and supported by others.','The needs can pull against each other. A step-by-step wizard helps people succeed at a hard task, and takes away choices while it does so.'],refs:{0:[1,2],1:[1]},
    when:['People sign up and then stop.','Reviewing points, streaks, and badges.','Learning, health, volunteering, and work tools.'],
    use:[['Find the starved need','Ask people who left. “It nagged me”, “I felt stupid”, and “nobody noticed” are three different problems.'],['Offer real choices','Pace, order, and the right to skip count. The colour of a badge does not.'],['Make progress informative','Show what a person can now do, and not only how often they came.'],['Let people meet','Even one other person is enough.']],
    limits:['It explains motivation in general terms, and does not predict what one person will do tomorrow.','Meeting needs is not the same as keeping people on a screen. Decide which one you are after.'],
    related:['streaks','social-norms','levels-of-processing'],sources:[S.needs,S.sdt]});

  /* People together */
  entry({slug:'front-and-back-stage',topic:SOCIAL,title:'Front stage & back stage',glyph:'theater',entryType:'Concept',
    aliases:['goffman','dramaturgy','impression management','sociology','presentation of self','service blueprint','privacy','roles'],
    description:'Lift the curtain on a restaurant and a video call. Who is performing, for whom, and where can they stop?',
    definition:'The sociologist Erving Goffman compared social life to theatre: we perform a role for an audience front stage, and prepare or rest back stage.',
    overview:['A waiter is a different person on each side of the kitchen door. Neither is false. Each region has its own audience and its own rules.','We hold several roles, and change between them as we move between groups. Online, the regions blur: a person can be on stage and at home at the same moment.'],refs:{0:[1],1:[1]},
    when:['Services with staff, where someone has to look calm.','Profiles, sharing, status, and cameras.','Shared homes, open offices, hospitals, and schools.'],
    use:[['Draw the curtain','Mark what each audience can see, and what moves between regions by accident.'],['Protect a back stage','Staff, students, and patients need somewhere to drop the role.'],['Show who is watching','Before posting, people should know which audience they are facing.'],['Let audiences stay apart','A boss, a grandmother, and a friend should not always get the same version.']],
    limits:['It is a metaphor. It can make ordinary behaviour sound like deception.','What counts as private, and who may see it, differs between households and cultures.'],
    related:['personas','user-journeys','personal-space'],sources:[S.stage]});

  entry({slug:'social-norms',topic:SOCIAL,title:'Social norms',glyph:'group',entryType:'Concept',
    aliases:['descriptive norm','injunctive norm','social proof','peer pressure','boomerang effect','behaviour change','nudge','sociology'],
    description:'Tell a household what its neighbours use. For some it helps, and for others it backfires. One small face changes that.',
    definition:'Social norms are the unwritten rules of a group. Some describe what people do, and others say what people approve of.',
    overview:['In a 2007 field experiment, households learned how much energy their neighbours used. High users cut down. Low users went up, because they had learned that they could.','Adding a sign of approval for low use removed that unwanted rise. What others do and what others approve of are two separate messages.'],refs:{0:[1],1:[1]},
    when:['Comparisons, leaderboards, and “most people choose…”.','Campaigns about waste, health, or safety.','Finding out why a rule is ignored.'],
    use:[['Check who is already better','A comparison with the average pulls from both sides.'],['Add approval','Tell people who do well that it is noticed.'],['Do not advertise the problem','“Many visitors take stones” also says that taking stones is normal.'],['Use true numbers','An invented majority is manipulation, and it is found out.']],
    limits:['This is one experiment about household energy. The size and direction of an effect can differ in your case.','Following the group is not always good. Norms also keep people out.'],
    related:['three-needs','split-test','cultural-iceberg'],sources:[S.norms]});

  entry({slug:'rites-of-passage',topic:SOCIAL,title:'Rites of passage',glyph:'door',entryType:'Model',
    aliases:['liminality','threshold','van gennep','victor turner','communitas','onboarding','transition','anthropology','ceremony','offboarding'],
    description:'Leave, cross, arrive. Compare a graduation, a new job, and a move abroad, and notice which step designers tend to skip.',
    definition:'A rite of passage marks a change in who someone is. It has three phases: separation, transition, and incorporation.',
    overview:['Arnold van Gennep described the three phases in 1909. A person leaves an old status, crosses a threshold, and is received in a new one.','The middle is called liminal. Victor Turner described people there as “betwixt and between”. Those who cross together often form a strong bond of equals.','Some changes have no rite at all. The authors of Third Culture Kids write that children who move between countries carry losses that no ceremony marks.'],refs:{0:[1],1:[1],2:[2]},
    when:['Onboarding, graduation, retirement, illness, and moving.','Closing an account, or ending a service.','A step that feels empty although it works.'],
    use:[['Design the goodbye','People arrive better when what they left has been acknowledged.'],['Give the middle its own rules','Say how long it lasts, and what is allowed to be unfinished.'],['Let people cross together','A cohort carries more than a checklist.'],['Mark the arrival','A key, a name on a door, or a shared meal says: you are one of us now.']],
    limits:['It is a pattern found in ceremonies. A sign-up form does not become a ritual by having three steps.','Rites belong to communities. Do not borrow their symbols as decoration.'],
    related:['stages-of-transition','user-journeys','front-and-back-stage'],sources:[S.rites,tck('86–91')],readings:[R.tck]});

  entry({slug:'stages-of-transition',topic:SOCIAL,title:'Five stages of a move',glyph:'journey',entryType:'Model',
    aliases:['transition','raft','david pollock','relocation','leaving well','goodbye','culture shock','change management','migration','switching','offboarding'],
    description:'Follow one person from a familiar shore to a new one. Then send them off without saying goodbye.',
    definition:'David C. Pollock described a move in five stages: involvement, leaving, transit, entering, and re-engagement.',
    overview:['A change can take a day. The transition, which is getting used to it, takes much longer. Each person in a family goes through it at their own pace.','People begin to leave long before the date. They call friends less and start nothing new, and friends stop asking them. In the middle, they know much that is of no use here, and nobody knows what they can do.','For leaving well, the book suggests building a RAFT: reconciliation, affirmation, farewells, and “think destination”. That is to mend quarrels, thank people, say goodbye, and prepare for what is ahead.'],refs:{0:[1],1:[1],2:[2]},
    when:['Relocation, a new school, a new job, or retirement.','Moving people from an old system to a new one.','Closing a service that people were fond of.'],
    use:[['Start before the date','Tell people early. The book advises this for children too.'],['Name a guide','Someone who answers questions and makes introductions shortens the entry.'],['Let people bring something','A familiar object, setting, or shortcut keeps the thread.'],['Expect a dip','After the first excitement often come flight and fight, and only then fit.']],
    limits:['The model comes from work with families abroad. Using it for software or jobs is our own extension.','The stages are not a timetable. People go back and forth, and some who move very often never reach the last one.'],limitRefs:{1:[3]},
    related:['rites-of-passage','third-culture','user-journeys'],sources:[tck('232–239, 249–251'),tck('240–246'),tck('260–265')],readings:[R.tck]});

  entry({slug:'personal-space',topic:SOCIAL,title:'Personal space',glyph:'persona',entryType:'Model',
    aliases:['proxemics','edward hall','interpersonal distance','intimate distance','social distance','crowding','anthropology','queue'],
    description:'Move two people closer together, and watch the meaning of the scene change with each step.',
    definition:'Proxemics is the study of how people use distance. Edward T. Hall described four zones: intimate, personal, social, and public.',
    overview:['Hall’s zones for Americans begin at touch. Intimate distance ends at about 45 cm, personal at about 120 cm, and social at about 3 m. Beyond that is public distance.','A later survey of about 9,000 people in 42 countries found wide differences. The preferred minimum distance to a stranger was around 140 cm in Romania and around 80 cm in Argentina.','Closeness is not one scale. In the same survey Romania preferred a large distance to strangers and a small one to intimate partners.','Two people can each try to correct the distance. In an example from Lewis, one steps in to be friendly, the other steps back to be comfortable, and both misread the move.'],refs:{0:[1],1:[2],2:[2],3:[3]},
    when:['Seating, counters, queues, lifts, and waiting rooms.','Robots, kiosks, and screens that approach people.','Virtual reality, games, and video framing.'],
    use:[['Mark distances on the floor','Tape shows more than a plan does.'],['Offer a choice of seats','Pairs, corners, and single places let people set their own distance.'],['Allow escape','Being close is easier when leaving is easy.'],['Think about the face on the screen','A face that fills a large display is at intimate distance.']],
    limits:['The survey asked which distance people prefer. It did not watch what they do.','In the survey, women and older people preferred more distance, and personality matters too. A country’s average is not a person.'],limitRefs:{0:[2],1:[2]},
    related:['body-percentiles','front-and-back-stage','context-in-communication'],sources:[S.zones,S.distance,collide('130–131')],readings:[R.collide]});

  entry({slug:'thick-description',topic:SOCIAL,title:'Thick description',glyph:'search',entryType:'Method',
    aliases:['ethnography','geertz','wink','ryle','field notes','observation','anthropology','qualitative research','context'],
    description:'One eye closes. Is it a twitch, a wink, a joke, or a rehearsal? The same picture, described four ways.',
    definition:'Thick description records an action together with what it means to the people involved, so that an outsider can understand it.',
    overview:['Clifford Geertz borrowed the example from Gilbert Ryle. A twitch and a wink look the same on film. One is a reflex, and the other is a message sent to someone in a shared code.','Thin description stops at the movement. Thick description adds the layers: who it was for, what it refers to, and what everyone present understood.','Usage data is thin by nature. It records that someone closed the page after eight seconds, and not that they had found what they needed.'],refs:{0:[1],1:[1]},
    when:['Writing field notes and interview summaries.','Explaining an odd number in the analytics.','Presenting research so that others can judge your interpretation.'],
    use:[['Write in two columns','What happened on the left. What it meant, to whom, and how you know on the right.'],['Quote before you explain','Keep people’s own words next to your reading of them.'],['Ask an insider','Check your interpretation with someone who shares the code.'],['Keep one unresolved detail','What you cannot explain yet is often the finding.']],
    limits:['It is an interpretation, and another observer may write a different one.','It takes time, and it does not tell you how common something is. Combine it with counting.'],
    related:['day-in-the-life','customer-interviews','cultural-iceberg'],sources:[S.geertz]});

  /* Culture */
  entry({slug:'cultural-iceberg',topic:CULTURE,title:'Cultural iceberg',glyph:'globe',entryType:'Model',
    aliases:['gary weaver','surface culture','deep culture','values','beliefs','localisation','localization','intercultural','anthropology'],
    description:'A greeting, a meal, and a meeting, above and below the waterline. Translating the top is the easy part.',
    definition:'The iceberg model divides culture into a small visible part, such as food and language, and a large hidden part of values, beliefs, and assumptions.',
    overview:['Gary Weaver suggested the image. We see the surface and use it to guess what lies beneath, and we collide when the guess is wrong.','He also gave a warning. As clothes, music, and apps grow alike around the world, people expect the depths to be alike too, and are more surprised when they are not.','Much of the hidden part is never taught. Children catch it from the people around them, and later find it hard to explain.'],refs:{0:[1],1:[1],2:[2]},
    when:['Moving a product to another country, or to another profession.','A translated service that still feels foreign.','Teams that agree on the words and not on what they mean.'],
    use:[['Sort your adaptations','Language, colour, and pictures are above the water. Who decides, who is thanked, and what is rude are below.'],['Ask about the last time it went wrong','Broken rules show themselves. Rules that are followed stay invisible.'],['Look under your own iceberg first','Your defaults are also somebody’s culture.']],
    limits:['An iceberg is solid and still. Cultures mix, argue, and change.','It can suggest that hidden values explain everything. Money, law, and power explain a good deal too.'],
    related:['context-in-communication','look-alike-think-alike','thick-description'],sources:[tck('56–58'),tck('58–60')],readings:[R.tck,R.collide]});

  entry({slug:'context-in-communication',topic:CULTURE,title:'High & low context',glyph:'balloon',entryType:'Model',
    aliases:['edward hall','high-context','low-context','indirect communication','direct communication','intercultural','tone of voice','reading the air'],
    description:'Three ways to say no to a deadline. Watch the meaning move out of the words and into the situation.',
    definition:'In low-context communication, the words carry the message. In high-context communication, much of it lies in the setting, the relationship, and what is left unsaid.',
    overview:['The anthropologist Edward T. Hall proposed the distinction. An explicit “no” and a thoughtful “that may be difficult” can carry the same answer, for people who share the code.','Everyone uses both. A family is high context with each other, and low context with the tax office.','Distance makes it harder. Lewis describes remote teams in which one side suspects that something is being hidden, while the other is tired of having everything explained.'],refs:{0:[1],2:[3]},
    when:['Feedback, error messages, refusals, and contracts.','Remote teams, where the setting disappears from the message.','Interviews in which people are too polite to criticise.'],
    use:[['Write important things out','A new user has none of your context. Neither does a colleague who joined yesterday.'],['Let people say no gently','Offer “not now” and “I would rather discuss it”.'],['Listen for the pause','In research, silence and praise without detail can both be criticism.'],['Agree on a code','Teams can decide what “fine” means.']],
    limits:['Countries are often sorted into “high” and “low”. A systematic review in 2011 found that most of these labels rest on weak evidence, with mixed and contradictory results.','Use it to describe a conversation, and not to predict a nationality.'],limitRefs:{0:[2]},
    related:['cultural-iceberg','lewis-model','word-picture-combinations'],sources:[S.hall,S.context,collide('125')],readings:[R.collide]});

  entry({slug:'lewis-model',topic:CULTURE,title:'Lewis model',glyph:'triangle',entryType:'Model',
    aliases:['richard lewis','when cultures collide','linear-active','multi-active','reactive','cross-cultural','meetings','teamwork','intercultural'],
    description:'The same one-hour meeting in three styles: a line of topics, a lively overlap, and a slow exchange of listening and reply.',
    definition:'Richard D. Lewis sorts working styles into three types: linear-active, multi-active, and reactive. Most people and places mix them.',
    overview:['Linear-active people plan, and do one thing at a time. Multi-active people do several at once, and let the importance of the person or the moment decide. Reactive people listen first, and answer with care.','The model builds on Edward T. Hall’s contrast between one-thing-at-a-time and many-things-at-once cultures. Lewis adds the reactive type, which listens before it acts.','He draws the types as the corners of a triangle and places countries along its sides. Germany and Switzerland mark the linear-active corner, Hispanic America the multi-active one, and Vietnam the reactive one. Japan sits close to Vietnam, and Italy and Spain close to Hispanic America.','Most people are a mixture. Lewis writes that age, profession, and the situation all move a person away from the national pattern.'],refs:{0:[1],1:[2],2:[1],3:[1]},
    when:['Planning workshops with people from different places or professions.','Calendars, meeting tools, and booking systems.','Understanding why one meeting felt rude to some and slow to others.'],
    use:[['Use it on yourself first','Mark where you sit, and compare within the team.'],['Decide how to begin','Lewis describes starts that range from straight to business to half an hour of small talk. Say which one you plan.'],['Mix the formats','Send the agenda ahead, leave open time, and invite written replies afterwards.'],['Question the default','Most calendars assume one thing at a time. Not all work does.']],
    limits:['Lewis warns against stereotypes, and still defends generalising about nations. Treat a country’s position as a conversation opener.','The positions rest on his own observation and on his company’s online questionnaires, with respondents of 68 nationalities. We did not find independent tests in a brief search.','The triangle gives an order along each side, and not a measured distance. The book also ranks Japan as the most reactive in one figure, and puts Vietnam at the corner in another.'],limitRefs:{0:[1],1:[1],2:[1]},
    related:['context-in-communication','cultural-dimensions','kinds-of-time'],sources:[collide('19–43, 126–129'),S.lewis],readings:[R.collide]});

  entry({slug:'cultural-dimensions',topic:CULTURE,title:'Cultural dimensions',glyph:'projection',entryType:'Model',
    aliases:['hofstede','power distance','individualism','collectivism','uncertainty avoidance','long-term orientation','indulgence','national culture','6d model'],
    description:'Two invented countries and six scales. Switch from averages to people, and see how much the two groups overlap.',
    definition:'Geert Hofstede’s model compares national cultures on six scales, such as how far people accept unequal power, or how they handle uncertainty.',
    overview:['The first scales came from surveys of IBM employees in more than 50 countries, around 1968 and 1972. Later work added two more.','A score has no meaning by itself. It only says that one country’s average lies higher or lower than another’s.','The averages hide the people. Two countries can differ clearly on paper while most of their inhabitants overlap.'],refs:{0:[2],1:[1],2:[1]},
    when:['Preparing questions before research in another country.','Reading studies that cite these scores.','Discussing how much hierarchy or certainty your service assumes.'],
    use:[['Turn a score into a question','Not “they avoid uncertainty” but “what do people need to know before they dare to book?”'],['Look at your own assumptions','A service that praises personal achievement has already chosen a side.'],['Then go and look','Local research outranks a national number.']],
    limits:['The first data came from a single company, half a century ago.','Applying a national average to an individual is an error with a name: the ecological fallacy.','“Masculinity” as the label for a scale has been criticised as outdated.'],limitRefs:{0:[2],1:[2],2:[2]},
    related:['lewis-model','cultural-iceberg','weighing-evidence'],sources:[S.hofstede,S.hofstedeLimits],readings:[R.collide]});

  entry({slug:'time-across-cultures',topic:CULTURE,title:'Direction of time',glyph:'timer',entryType:'Concept',
    aliases:['timeline direction','right to left','rtl','aymara','next button','mirroring','localisation','future','past','scrolling'],
    description:'Put a seed, a sprout, and a tree in order. The answer depends on how you read, and in some places on which way you face.',
    definition:'We picture time as space, and cultures place it differently: left to right, right to left, or along the path of the sun.',
    overview:['People who read from left to right tend to put the future on the right. Readers of Arabic and Hebrew tend to put it on the left.','In some Aboriginal Australian communities, time follows the sun from east to west. The same pictures are laid out differently when the person turns around.','The Aymara of South America speak of the future as behind them. Lewis reports the same picture from Madagascar. It makes sense: we can see the past, and not what is coming.'],refs:{0:[1],1:[1],2:[1,2]},
    when:['Timelines, progress bars, calendars, and before-and-after pictures.','Next and back buttons, swipes, and scrolling.','Mirroring an interface for right-to-left languages.'],
    use:[['Follow the reading direction','Mirror timelines and arrows together with the text.'],['Label the ends','“Earlier” and “later” cost two words.'],['Decide who moves','Does the person travel through the pictures, or do the pictures come to the person? Norman found that audiences split on this.'],['Number the steps','Order then survives any layout.']],
    limits:['These are common preferences within a group, and people learn new ones quickly.','Not everything mirrors. Check the conventions for clocks, music, and media controls before you flip them.'],
    related:['kinds-of-time','natural-mapping','segmented-timelines'],sources:[norman('3'),collide('50–51')],readings:[R.norman,R.collide]});

  entry({slug:'kinds-of-time',topic:CULTURE,title:'Clock, event & circle time',glyph:'timer',entryType:'Model',
    aliases:['punctuality','linear time','multi-active time','cyclic time','monochronic','polychronic','schedule','deadline','lateness','calendar'],
    description:'One bus leaves at nine, one leaves when it is full, and one traveller walks round the pond before deciding.',
    definition:'Time can be measured by the clock, by what is happening, or by what comes round again. Lewis calls these linear, multi-active, and cyclic time.',
    overview:['By the clock, time is a supply that can be saved or wasted. The timetable decides, and the task fits into it.','By the event, a thing ends when it is finished. Lewis tells of buses in Madagascar that leave when they are full, which is also when most passengers want to go.','In a circle, chances return. There is no hurry to decide, and it is wise to walk around a question a few times first.'],refs:{0:[1],1:[2],2:[1]},
    when:['Booking, opening hours, queues, and deliveries.','Projects shared by people with different ideas of “late”.','Deciding when a reminder should appear.'],
    use:[['Ask what starts it','Some things should begin at nine, and others when everyone is there.'],['Show the trigger','“Leaves when full, 3 seats left” is as clear as a time.'],['Leave room to return','Let people save a decision and come back to it without starting again.'],['Say what late means','Agree on it once, and save many apologies.']],
    limits:['Lewis links each kind to parts of the world. Everyone uses all three: trains by the clock, dinner by the event, and gardens by the circle.','The book draws on the author’s experience and on stories. It is not a measurement of punctuality.'],
    related:['lewis-model','time-across-cultures','calendar-heatmap'],sources:[collide('44–50'),collide('50–51')],readings:[R.collide]});

  entry({slug:'look-alike-think-alike',topic:CULTURE,title:'Cultural identity model',glyph:'persona',entryType:'Model',
    aliases:['polvan','hidden immigrant','foreigner','adopted','mirror','belonging','identity','third culture kids','look alike think alike','tck'],
    description:'Look alike or different, think alike or different. Four boxes, and two of them surprise everyone in the room.',
    definition:'David Pollock and Ruth Van Reken’s model compares how much a person looks like the people around them with how much they think like them.',
    overview:['A foreigner looks different and thinks differently, and a mirror does neither. In both cases people get what they expect.','The other two boxes cause the trouble. A hidden immigrant looks local and misses the unwritten rules, and nobody makes allowances. An adopted person knows the rules by heart, and is still treated as a visitor.','People who move often change boxes. The same person can be an obvious foreigner in one country, and a hidden immigrant when they come “home”.','People find ways to cope. Some copy everyone, some show loudly that they are different, and some stay at the edge and watch.'],refs:{0:[1],1:[1],2:[1],3:[2]},
    when:['Help and onboarding that is offered only to people who look new.','Forms and staff who guess language or origin from a name or a face.','Research recruitment: who counts as local?'],
    use:[['Offer help to everyone','Put “New here?” where all can see it, so that nobody has to look lost.'],['Ask, and do not guess','Let people choose language and form of address themselves.'],['Explain the unwritten rule','Who orders first? Where do you pay? Write it down for all.'],['Welcome the mix','Let people give more than one answer about where they belong.']],
    limits:['The authors call it a starting point for discussion, far simpler than real identity.','“Looks like” depends on who is looking, and often on prejudice. The model describes that judgement. It does not justify it.'],limitRefs:{0:[1]},
    related:['third-culture','cultural-iceberg','personas'],sources:[tck('73–76'),tck('154–158, 279')],readings:[R.tck]});

  entry({slug:'third-culture',topic:CULTURE,title:'Third culture',glyph:'plane',entryType:'Concept',
    aliases:['third culture kids','tck','atck','expatriate','cross-cultural childhood','where are you from','home','global nomad','ruth useem','belonging','names'],
    description:'Not the parents’ culture, not the host country’s, but the life shared by people in between. Then try answering one short form field.',
    definition:'A third culture is the way of life shared by people who live between a home culture and a host culture. Children who grow up in it are called third culture kids.',
    overview:['The sociologist Ruth Hill Useem coined the term in the late 1950s, after studying American families in India. The third culture is not a mixture of the other two. It is what mobile people have in common with each other.','Two things run through the experience: growing up among several cultures, and constant movement, one’s own or other people’s.','Home is often people, and not a place. In the book, young people who move a lot answer that home is wherever their family is.','For designers, the group is a useful test. Many services assume one country, one language, one address, and one simple answer to “Where are you from?”'],refs:{0:[1],1:[1],2:[3]},
    when:['Profiles, registration, and identity checks.','Schools, relocation, banking, and health services for people who move.','Finding out which assumptions about “home” a product makes.'],
    use:[['Ask for what you need','Citizenship, birthplace, residence, and mother tongue are four questions. Pick the one you mean.'],['Allow several answers','Two passports, three languages, and an address that changed in August are ordinary.'],['Relax the name field','W3C advises one full-name field where possible, and no required family name.'],['Keep things portable','Records, friends, and progress should survive a change of country.']],
    limits:['The term grew out of families posted abroad by employers, often with privileges that refugees and labour migrants do not have.','It names a shared experience, and does not tell you how one person feels about it.'],limitRefs:{0:[1]},
    related:['look-alike-think-alike','stages-of-transition','cultural-iceberg'],sources:[tck('15–19'),S.names,tck('184–189')],readings:[R.tck]});

  /* Bands and problems for the map. Each problem lists [slug, why it is worth a look]. */
  window.DesignpediaPeople={
    bands:[
      ['Body','Can they reach it, hold it, hit it?',['body-percentiles','pointing-distance']],
      ['Senses & mind','Can they see it, understand it, remember it, enjoy it?',['perceptual-grouping','affordances-and-signifiers','natural-mapping','mental-models','action-cycle','feedback','constraints','slips-and-mistakes','swiss-cheese-model','memory-in-the-world','learned-helplessness','levels-of-processing','flow','three-needs']],
      ['People together','Who is watching, and what is expected?',['front-and-back-stage','social-norms','rites-of-passage','stages-of-transition','personal-space','thick-description']],
      ['Culture','What goes without saying here, and not elsewhere?',['cultural-iceberg','context-in-communication','lewis-model','cultural-dimensions','kinds-of-time','time-across-cultures','look-alike-think-alike','third-culture']]
    ],
    problems:{
      find:['They cannot find it',{'affordances-and-signifiers':'Is there a sign of what to do?','perceptual-grouping':'Does it seem to belong to something else?','pointing-distance':'Is it too small or too far away?','action-cycle':'At which stage do they get lost?','feedback':'Did anything show that it worked?'}],
      wrong:['They press the wrong one',{'natural-mapping':'Does the layout match the thing it controls?','slips-and-mistakes':'Was the plan wrong, or only the hand?','constraints':'Could the wrong action be impossible?','memory-in-the-world':'Are they expected to remember too much?','mental-models':'What do they think it does?','swiss-cheese-model':'Which other safeguards failed too?'}],
      stop:['They stop coming back',{'three-needs':'Which need is starved?','levels-of-processing':'Was it only good at first sight?','social-norms':'Does anyone else do it, and does anyone approve?','rites-of-passage':'Were they ever properly welcomed?','flow':'Is it too hard, or too easy by now?','learned-helplessness':'Do they think it is their own fault?','stages-of-transition':'Are they still saying goodbye to the old one?'}],
      awkward:['It feels awkward',{'front-and-back-stage':'Is a private moment on show?','personal-space':'Is someone standing too close?','body-percentiles':'Was it built for another body?','look-alike-think-alike':'Is someone taken for what they are not?'}],
      abroad:['It fails in another country',{'cultural-iceberg':'Was only the surface translated?','context-in-communication':'What was said without words?','time-across-cultures':'Which way does “next” point?','kinds-of-time':'What does “late” mean here?','lewis-model':'Whose idea of a meeting is this?','cultural-dimensions':'Which questions should research ask?','third-culture':'What about people with several homes?'}],
      odd:['We do not know why they do it',{'thick-description':'What does it mean to them?','mental-models':'What explanation are they acting on?','social-norms':'What does the group expect?','cultural-iceberg':'Which rule is too obvious to mention?'}]
    }
  };

  const reading=(r,{edition,visual,sections,related,sources,description,definition,aliases})=>articles.push({slug:r.slug,title:r.title,author:r.author,format:'Book',edition,originalUrl:r.url,collection:'Readings',entryType:'Book',kind:'reading',category:'Reading library',glyph:'book',aliases,description,definition,checked:'23 December 2026',visual:{original:true,url:r.url,...visual},related,sources,sections});
  reading(R.norman,{edition:'Revised and expanded edition, Basic Books, 2013. Our citations give chapters, because the copy we read has no printed page numbers.',
    aliases:['don norman','doet','psychology of everyday things','poet','affordance','usability'],
    description:'Why doors, stoves, and switches defeat clever people, and why that is not their fault.',
    definition:'Norman explains everyday objects with cognitive psychology, and argues that what we call human error is usually bad design.',
    visual:{src:'./assets/readings/everyday-things.svg',alt:'A door with a handle that says push',caption:'Designpedia illustration, not the book’s cover. Open the author’s page ↗'},
    sections:[
      {id:'overview',title:'About the book',paragraphs:['First published in 1988 as The Psychology of Everyday Things. The 2013 revision adds signifiers, new examples, and two new chapters on design practice and business.'],paragraphRefs:{0:[1]}},
      {id:'chapters',title:'Chapter guide',items:[['1. Everyday things','Affordances, signifiers, mapping, feedback, and conceptual models.'],['2. Everyday actions','The seven stages, the two gulfs, and three levels of processing.'],['3. Head and world','Memory, natural mapping, and how mappings vary with culture.'],['4. Knowing what to do','Four kinds of constraint, and the forcing functions.'],['5. Human error?','Slips, mistakes, and designing so that errors do less harm.'],['6. Design thinking','Finding the right problem, the double diamond, and iteration.'],['7. In business','Competition, slow change, and the duties of designers.']]},
      {id:'read-with',title:'Questions to read with',bullets:['Which object at home do you still operate wrongly? Which chapter explains it?','Where do you blame yourself for a design?','Which “natural” controls would not be natural elsewhere?']},
      {id:'scope',title:'Scope of this guide',paragraphs:['We read chapters 1 to 6. Chapter 7, on business, is listed from the contents page only. The explanations are in our own words and the drawings are ours.']}
    ],related:['people-map','affordances-and-signifiers','action-cycle'],sources:[['Don Norman: The Design of Everyday Things, revised and expanded edition',pages.norman]]});
  reading(R.tck,{edition:'Third edition, Nicholas Brealey, 2017. Page numbers follow this edition.',
    aliases:['tck','atck','pollock','van reken','expat','global nomad','belonging'],
    description:'The standard book on growing up between countries, and on why “Where are you from?” can be a hard question.',
    definition:'Pollock, Van Reken, and Pollock describe children who spend much of their childhood outside their parents’ culture, with what they gain and what they lose.',
    visual:{src:'./assets/readings/third-culture-kids.svg',alt:'A small figure with a suitcase between two houses on two shores',caption:'Designpedia illustration, not the book’s cover. Open the publisher’s page ↗'},
    sections:[
      {id:'overview',title:'About the book',paragraphs:['The book combines interviews, stories, and models. It was written for families, schools, and the grown-up children themselves, and is not about design. Its models of visible and invisible culture still travel well.'],paragraphRefs:{0:[1]}},
      {id:'chapters',title:'Parts of the book',items:[['Part I. Understanding the world of TCKs','Who they are, and why culture and mobility matter in childhood.'],['Part II. The TCK profile','What such a childhood gives and costs: flexibility, languages, friendships, restlessness, and growing up unevenly.'],['Part III. The TCK journey','The five stages of a move, the hard return “home”, and adult life.'],['Part IV. Benefits and challenges','What parents, schools, and organisations can do.']]},
      {id:'read-with',title:'Questions to read with',bullets:['Which forms and services assume that a person has one home?','What do people lose in a move that no list of belongings shows?','When have you looked local and felt foreign?']},
      {id:'scope',title:'Scope of this guide',paragraphs:['We read chapters 1 to 14, up to page 291. We only skimmed the last chapters, which give advice to grown-up children, parents, and organisations.']}
    ],related:['third-culture','look-alike-think-alike','stages-of-transition'],sources:[['Hachette UK: Third Culture Kids',pages.tck]]});
  reading(R.collide,{edition:'Fourth edition, Nicholas Brealey, 2018. Page numbers follow this edition.',
    aliases:['richard lewis','lewis model','leading across cultures','cross-cultural','intercultural'],
    description:'A practical guide to working across cultures, and the home of the linear-active, multi-active, and reactive triangle.',
    definition:'Lewis describes how communication, meetings, and leadership differ between countries, and sorts the styles into three types.',
    visual:{src:'./assets/readings/when-cultures-collide.svg',alt:'Three overlapping shapes: a row of squares, a cluster of circles, and a slow wave',caption:'Designpedia illustration, not the book’s cover. Open the publisher’s page ↗'},
    sections:[
      {id:'overview',title:'About the book',paragraphs:['Lewis writes for people who do business abroad, and explains his ideas with stories and many small diagrams. The first two parts are general. The third, more than half of the book, goes through countries and regions one by one.']},
      {id:'chapters',title:'Chapter guide',items:[['1–2. Language and conditioning','How language and upbringing shape what seems normal.'],['3. Categorizing cultures','The Lewis model, its triangle, and its mixtures. Start here.'],['4. The use of time','Clock, event, and circle.'],['5–6. Communication and manners','How people speak, listen, and dine.'],['7–9. Leading and trust','Status, teams, and trust at a distance.'],['10. Meetings of the minds','How meetings begin, unfold, and reach decisions.'],['11–75. Countries and regions','Short portraits, to look things up in.']]},
      {id:'read-with',title:'Questions to read with',bullets:['Is a statement about a country based on data, on experience, or on an anecdote?','Would people from that country recognise themselves?','What would the same description of your own country leave out?']},
      {id:'scope',title:'Scope of this guide',paragraphs:['We read chapters 3, 4, 5, 7, and 10, and parts of 8 and 9. The rest is listed from the contents page. We did not read the country portraits, and our entries do not rely on them.']}
    ],related:['lewis-model','kinds-of-time','context-in-communication'],sources:[['Hachette UK: When Cultures Collide',pages.collide]]});
})();
