/* Design thinking techniques, explained in our own words after a reading of Lewrick, Link & Leifer, The Design Thinking Playbook.
   One invented project, the laundry room at Number 12, runs through most of the examples. Demos live in playbook-demos.js. */
(() => {
  const {articles}=window.Designpedia;
  const page='https://www.wiley-vch.de/en/areas-interest/finance-economics-law/the-design-thinking-playbook-978-1-119-46747-2';
  const book=pages=>[`Lewrick, Link & Leifer: The Design Thinking Playbook (2018), ${/[–,]/.test(pages)?'pp.':'p.'} ${pages}`,page];
  const S={
    diamond:['Design Council: History of the Double Diamond','https://www.designcouncil.org.uk/resources/the-double-diamond/history-of-the-double-diamond/'],
    groan:['Chris Corrigan: The diamond of participation','https://www.chriscorrigan.com/parkinglot/the-diamond-of-participation/'],
    wicked:['Rittel & Webber (1973): Dilemmas in a general theory of planning, Policy Sciences','https://link.springer.com/doi/10.1007/BF01405730'],
    aeiou:['Open Practice Library: AEIOU observation framework','https://openpracticelibrary.com/practice/aeiou-observation-framework'],
    empathy:['Dave Gray: Updated empathy map canvas','https://medium.com/the-xplane-collection/updated-empathy-map-canvas-46df22df3c8a'],
    jobs:['HBS Working Knowledge: Clay Christensen’s milkshake marketing','https://www.library.hbs.edu/working-knowledge/clay-christensens-milkshake-marketing'],
    hook:['Farnam Street: Hooked, on Nir Eyal’s model','https://fs.blog/hooked/'],
    lead:['Eric von Hippel (1986): Lead users, Management Science','https://ideas.repec.org/a/inm/ormnsc/v32y1986i7p791-805.html'],
    windows:['ASQ: Nine windows','https://asq.org/quality-resources/nine-windows'],
    hmw:['Nielsen Norman Group: “How might we” questions','https://www.nngroup.com/articles/how-might-we-questions/'],
    storm:['Diehl & Stroebe (1987): Productivity loss in brainstorming groups','https://homepages.se.edu/cvonbergen/files/2013/01/Productivity-Loss-In-Brainstorming_Toward-the-Solution-of-a-Riddle.pdf'],
    scamper:['Wikiversity: SCAMPER','https://en.wikiversity.org/wiki/Instructional_design/Divergent_Thinking/SCAMPER'],
    body:['Oulasvirta, Kurvinen & Kankainen (2003): Understanding contexts by being there','https://doi.org/10.1007/s00779-003-0238-7'],
    maps:['Nielsen Norman Group: Cognitive maps, mind maps, and concept maps','https://www.nngroup.com/articles/cognitive-mind-concept/'],
    stake:['Nielsen Norman Group: Stakeholder analysis','https://www.nngroup.com/articles/stakeholder-analysis/'],
    affinity:['Nielsen Norman Group: Affinity diagramming','https://www.nngroup.com/articles/affinity-diagram/'],
    grid:['Center for Care Innovations: Feedback capture grid','https://www.careinnovations.org/wp-content/uploads/2017/10/FEEDBACK_CAPTURE_GRID.pdf']
  };
  const reading={slug:'reading-design-thinking-playbook',title:'The Design Thinking Playbook',author:'Michael Lewrick, Patrick Link & Larry Leifer',format:'Book',url:page,why:'The book this entry draws on. It places each technique in a phase, with instructions for running it with a team.'};
  const entry=({overview,refs,when,note,how,access,...rest})=>articles.push({kind:'pattern',collection:'Methods & techniques',entryType:'Technique',checked:'23 December 2026',readings:[reading],...rest,sections:[
    {id:'overview',title:'At a glance',paragraphs:overview,paragraphRefs:refs||{}},
    {id:'when-to-use',title:'When it helps',bullets:when,note},
    {id:'decisions',title:'How to use it',items:how},
    {id:'accessibility',title:'Accessibility',bullets:access}
  ]});
  window.DesignpediaPlaybook={entry,book};

  entry({slug:'design-thinking-cycle',title:'Design thinking cycle',category:'Design process',collection:'Processes',entryType:'Process',glyph:'iteration',
    aliases:['design thinking','micro cycle','macro cycle','understand observe define ideate prototype test','d.school','hpi','human-centred design'],
    description:'Walk one laundry room through six phases. Each phase opens the techniques that belong there.',
    definition:'The design thinking cycle moves from understanding people, through ideas and prototypes, to a test, and then starts again with what was learned.',
    overview:['The Playbook uses six phases: understand, observe, define a point of view, ideate, prototype, and test. It adds a pause to reflect before the next round.','Schools and companies divide the same path differently, into three to seven phases. The names matter less than knowing which phase you are in, because each one asks for another way of thinking.','A project runs through this small cycle many times. The larger movement, from many possibilities to one, is shown in From first idea to final prototype.'],refs:{0:[1],1:[2],2:[3]},
    when:['Planning work on a problem that involves people and has no obvious answer.','Explaining to a team why it is too early, or too late, for a certain activity.','Finding a technique for the situation you are in.'],note:'The circle looks tidy and real projects do not. Jumping back from a test to observation is normal.',
    how:[['Say the phase out loud','Start a session by naming the phase, so that nobody judges ideas while others are still collecting them.'],['Stay long enough to be surprised','If observing only confirmed what you believed, you probably watched too little.'],['Close each round','Write down what you keep, what you change, and what you want to know next.'],['Go round quickly','Three rough rounds usually teach more than one careful one.']],
    access:['Include disabled people in the observe and test phases, and not only in a final check.','Give the phases as a numbered list as well as a circle.'],
    related:['prototype-path','groan-zone','iterative-design','reflective-conversation'],sources:[book('37, 40–43'),book('38–39'),book('45–48')]});

  entry({slug:'groan-zone',title:'Open up, groan, close down',category:'Design process',collection:'Processes',entryType:'Process',glyph:'mapping',
    aliases:['groan zone','double diamond','diverge','converge','divergent thinking','convergent thinking','sam kaner','design council'],
    description:'Drag through a project and watch ideas spread and gather. The hardest stretch is in the middle, and it is supposed to be there.',
    definition:'Teams first widen the range of ideas and then narrow it. The groan zone is the uncomfortable stretch in between, when there are many views and no shared answer yet.',
    overview:['Diverging and converging ask for opposite behaviour. One collects without judging and the other chooses. The Playbook treats the switch between them as one of the hardest moments in a project.','The Double Diamond puts two of these movements in a row: one to find the right problem, and one to find the right solution. The Design Council made it in 2003 and began presenting it the year after.','The groan zone comes from Sam Kaner’s work on group decisions. The confusion there is a sign that people are taking each other’s views seriously, and not a sign that the group has failed.'],refs:{0:[1],1:[2],2:[3,4]},
    when:['A team argues about solutions while others are still describing the problem.','A workshop feels stuck, and someone suggests just picking an idea.','You need to explain why a project looks messier now than it did last week.'],note:'The Playbook uses both models without saying where they come from. The other two sources give their history.',
    how:[['Name the mode','“We are collecting for twenty minutes” lets people relax their judgement.'],['Set the end of collecting in advance','A deadline makes the change of mode easier than a feeling does.'],['Slow down in the middle','Ask people to explain each other’s views before anyone defends their own.'],['Watch for early decisions','Ideas that were cut off without a hearing come back later in the project.']],
    access:['Let people contribute in writing. Fast discussion rewards the quickest speakers.','Say when the mode changes. Do not depend on people picking it up from the mood.'],
    related:['design-thinking-cycle','brainstorming','sorting-ideas','stakeholder-map'],sources:[book('36–37'),S.diamond,S.groan,book('181–182')]});

  entry({slug:'prototype-path',title:'From first idea to final prototype',category:'Design process',collection:'Processes',entryType:'Process',glyph:'prototype',
    aliases:['dark horse prototype','funky prototype','critical function prototype','vision prototype','macro cycle','functional prototype','benchmarking'],
    description:'Eight prototypes of one laundry room. The strange ones in the middle are there on purpose.',
    definition:'The prototype path is a sequence of prototypes that first becomes bolder, to widen the search, and then more exact, to settle the solution.',
    overview:['Early prototypes answer different questions. One checks the single function that everything depends on. One borrows from another field. A dark horse removes something everyone takes for granted, and a funky prototype ignores cost and permission.','The vision prototype then combines the best parts into one picture of the solution. From there the prototypes become more complete: functional, finished, and final.','The authors say that the order can change. What matters is trying the bold versions before the team has fallen in love with a sensible one.'],refs:{0:[1],1:[2],2:[3]},
    when:['All the ideas on the table look like small improvements.','A team wants to polish its first idea.','Planning which prototypes a longer project needs, and why.'],note:'A dark horse is a question and not a proposal. Judge it by what it teaches.',
    how:[['Start with the critical function','Build the one thing that must work, and nothing around it.'],['Remove a fixed point','List what every solution has in common. Build one that does without it.'],['Give each prototype one question','If you cannot name the question, you are decorating.'],['Carry parts forward','The strange versions rarely survive, but one detail from them often does.'],['Then slow down','Later prototypes need more time, more testing, and the people who will build the real thing.']],
    access:['Test access in the functional prototype. In the finished one it is expensive to change.','Offer more than one way to try a prototype, for example by voice as well as by touch.'],
    related:['rapid-prototyping','design-thinking-cycle','paper-prototype','virtual-worlds'],sources:[book('46–47'),book('47–48'),book('45')]});

  entry({slug:'why-how-ladder',title:'Why–how ladder',category:'Research & synthesis',glyph:'layers',
    aliases:['asking why','abstraction ladder','laddering','problem statement','wicked problem','ill-defined problem','well-defined problem','design challenge','design brief'],
    description:'Climb with “why?” and go down with “how?”. Find the step where the problem is worth solving and still possible to solve.',
    definition:'The why–how ladder changes the size of a problem. Asking why makes it wider, and asking how makes it narrower.',
    overview:['Any problem can be stated too small or too large. Too small, and only one answer fits. Too large, and nobody knows where to begin.','The Playbook sorts problems into three kinds. A well-defined one has a correct solution. An ill-defined one has several. A wicked one is hard even to describe, and each attempt at solving it changes how it looks.','“Wicked” comes from Rittel and Webber, who wrote about social policy in 1973. They argued that such problems have no final formulation and no solution that is simply true or false.'],refs:{0:[1],1:[2],2:[3]},
    when:['Writing or questioning a design brief.','The brief already contains the solution.','A discussion swings between tiny details and the state of the world.'],note:'If you cannot find the perfect step, start anyway. The first round will show whether the question was too narrow or too wide.',
    how:[['Write the problem as you received it','Put it in the middle, even if you disagree with it.'],['Climb two or three steps','Ask why it matters to the person, not to the company.'],['Go down again another way','From a higher step there are several ways down. The first brief only described one.'],['Choose the step together','A good level feels slightly uncomfortable and still suggests a first move.']],
    access:['Say the problem without describing people as the problem. A steep stair is the obstacle, and not the person who cannot climb it.','Read each step aloud when the ladder is only drawn on a wall.'],
    related:['point-of-view','reframing','assumptions'],sources:[book('50'),book('50–51'),S.wicked,book('54–55')]});

  entry({slug:'empathy-map',title:'Empathy map',category:'Research & synthesis',glyph:'persona',
    aliases:['says thinks does feels','see hear say do','user canvas','pains and gains','dave gray','xplane'],
    description:'One person in the middle, and what they see, hear, say, do, think, and feel around them. Switch off the guesses and see what is left.',
    definition:'An empathy map gathers what a team knows about one person’s situation around a drawing of that person.',
    overview:['The Playbook’s version has areas for seeing, hearing, thinking and feeling, and speaking and doing. Pains and gains stand below. Dave Gray designed the original map at XPLANE. His later canvas begins with a goal: who the person is, and what they need to do.','Its best use is to show the holes. Most teams fill in “says” quickly and discover that “hears” is empty.','A map drawn from memory is a list of assumptions. It becomes research when real observations replace them.'],refs:{0:[1,2],2:[1]},
    when:['Right after an interview or a visit, while the details are fresh.','Before making a persona, to see what you really know.','Bringing someone who missed the research closer to a person’s situation.'],note:'Thoughts and feelings are always an interpretation. Write what made you think so beside each one.',
    how:[['Map one person in one situation','“Sam on a Tuesday evening” works better than “tenants”.'],['Use quotes and actions','Write what was said and done before you interpret it.'],['Mark every guess','Use another colour. Take the guesses with you to the next interview.'],['Look for contradictions','What people say and what they do often disagree. That is where the insights are.']],
    access:['“See” and “hear” are about what reaches the person. Adapt them for people who are blind or deaf, instead of leaving the field empty.','Mark guesses with a word or a pattern as well as a colour.'],
    related:['personas','aeiou','customer-interviews','point-of-view'],sources:[book('28'),S.empathy]});

  entry({slug:'aeiou',title:'AEIOU: five ways to look at a place',category:'Research & synthesis',glyph:'journey',
    aliases:['activities environments interactions objects users','observation framework','field observation','ethnography','rick robinson','observation checklist'],
    description:'One busy laundry room, looked at five times. Each letter makes you notice something the others missed.',
    definition:'AEIOU is an observation checklist with five letters: activities, environment, interactions, objects, and users.',
    overview:['It is hard to observe everything at once, so the letters give you one question at a time. What are people doing? What is the place like? Who and what meets whom? Which things are used? Who is here?','The Open Practice Library credits the framework to Rick E. Robinson. The Playbook recommends it for people who are new to observing, because it gives them something definite to do.','The most useful notes are often about traces: a note taped to a machine, a chair in the wrong place, a trick somebody invented.'],refs:{0:[1,2],1:[2,1]},
    when:['Visiting a place for the first time.','Sending several people out and wanting to compare their notes.','Sorting photographs and notes after a visit.'],note:'The five letters are a way to look and not a way to explain. Finding the pattern still comes afterwards.',
    how:[['Look before you talk','Spend ten minutes without asking anybody anything.'],['Take one letter at a time','Or give each person in the team a letter.'],['Note what happens before and after','People arrive from somewhere and leave with something.'],['Collect workarounds','Every home-made fix points to a need that nobody has met.'],['Ask permission','Tell people what you are doing, and ask before taking photographs.']],
    access:['Notice who is missing. A place with stairs hides the people who cannot get in.','Record sound, smell, light, and temperature as well as what you can see.'],
    related:['day-in-the-life','empathy-map','thinking-maps','thick-description'],sources:[book('29'),S.aeiou]});

  entry({slug:'jobs-to-be-done',title:'Jobs to be done',category:'Research & synthesis',glyph:'recipe',
    aliases:['jtbd','job story','when i want to so i can','milkshake','clayton christensen','hire a product','anthony ulwick'],
    description:'One flask, three people, three different jobs. Change the job, and the competition changes with it.',
    definition:'Jobs to be done asks what people are trying to get done when they “hire” a product, and what they would hire instead.',
    overview:['Two people can buy the same thing for different reasons, and one person can buy it for different reasons on different days. A description of the buyer does not explain the purchase. The situation does.','Clayton Christensen made the idea known with a study of milkshakes. Commuters bought them in the morning because a thick shake lasted through a dull drive and needed only one hand. Its rivals were bananas and doughnuts, and not other milkshakes.','A job can be written as one sentence: when I am in this situation, I want to do this, so that I can reach that.'],refs:{0:[2],1:[2,1],2:[1]},
    when:['People use a product in ways that nobody planned.','A comparison with direct competitors gives no new ideas.','Deciding which features matter in a certain situation.'],note:'A job is not a task on a screen. “Fill in the form” is a step. “Know that my child has a place” is a job.',
    how:[['Ask about the last time','What happened just before you bought it? What did you use until then?'],['Find what was fired','The thing people stopped using tells you what the job is.'],['Write the sentence without your product','If the product is in the sentence, it is a feature and not a job.'],['Include the feeling','Many jobs are partly about how people want to feel or be seen.']],
    access:['Ask what people hire to get round an inaccessible product. The job is often “do it without having to ask for help”.','Write the job without assuming hands, sight, or hearing.'],
    related:['personas','customer-interviews','point-of-view','value-proposition-canvas'],sources:[book('31'),S.jobs]});

  entry({slug:'hook-canvas',title:'Hook canvas',category:'Feedback & motivation',glyph:'streak',
    aliases:['hooked','hook model','nir eyal','habit loop','trigger action variable reward investment','habit-forming','engagement','dark patterns'],
    description:'Follow the four steps that turn use into habit. Then change one of them, and see when a helpful loop becomes a trap.',
    definition:'The hook canvas maps how a product becomes a habit, in four steps: trigger, action, variable reward, and investment.',
    overview:['A trigger starts it, from outside like a notification or from inside like boredom. The action is the smallest thing a person can do. The reward varies, which keeps it interesting. The investment is something people put in that makes the next round more likely.','The Playbook presents the framework under Alex Cowan’s name. The four steps are Nir Eyal’s model, from his book Hooked.','The same canvas can be used the other way round, to find out why a product is hard to put down and what should change.'],refs:{0:[1,2],1:[1,2]},
    when:['Designing for something people want to do regularly, such as practice, medicine, or exercise.','Understanding why people return, or why they stopped.','Reviewing whether a product takes more attention than it deserves.'],note:'Ask whether people would still want the habit if they saw this canvas. If you would rather not show it to them, change the design.',
    how:[['Start with the inner trigger','Which feeling or moment should lead here? Name it honestly.'],['Make the action small','Remove steps until it can be done when somebody is tired.'],['Reward the goal, and then stop','A good reward finishes something. An endless feed never does.'],['Let people leave','Make it easy to pause, export, and turn the triggers off.']],
    access:['Do not use movement or sound as the only trigger. Let people choose how they are reminded.','Avoid penalties for a missed day. Illness and caring for others interrupt routines.'],
    related:['streaks','jobs-to-be-done','three-needs'],sources:[book('30'),S.hook]});

  entry({slug:'lead-users',title:'Lead users',category:'Research & synthesis',glyph:'activity',
    aliases:['eric von hippel','extreme users','early adopters','user innovation','workarounds','crossing the chasm','adoption curve'],
    description:'Some people meet tomorrow’s problem today, and build their own answer. Follow one bicycle from hack to everyday product.',
    definition:'Lead users have a strong need long before most people do, and have often started to solve it themselves.',
    overview:['Eric von Hippel described them in 1986 as people whose strong needs today will become common months or years later. The Playbook mentions mountain bikes as something that lead users built first.','They are useful because they can talk from experience about a situation that others can only imagine.','There is a gap between them and everybody else. A solution that delights lead users may be too demanding, too expensive, or too odd for the majority.'],refs:{0:[2,1],1:[2],2:[3]},
    when:['Looking further ahead than customer interviews usually reach.','A need is new, and most people cannot describe it yet.','You keep hearing about home-made solutions.'],note:'A lead user is not the same as an enthusiastic customer. Look for a strong need and a home-made answer.',
    how:[['Start from a trend','Ask who already lives with the extreme version of it.'],['Look next door','People in another field may have solved the same thing, under another name.'],['Study the hack','What did they give up in order to get it? That shows what matters most.'],['Design with them','Invite them to develop the concept, and not only to comment on it.'],['Check with everybody else','Test the result with people who do not care about the subject.']],
    access:['Disabled people are often lead users. They meet barriers early and invent ways round them.','Pay and credit people for the ideas they contribute.'],
    related:['future-user','day-in-the-life','customer-interviews'],sources:[book('66'),S.lead,book('67')]});

  entry({slug:'future-user',title:'Future user',category:'Futures & strategy',glyph:'scenario',
    aliases:['future persona','generational','extrapolate persona','foresight','ageing','life stage'],
    description:'Two people, twelve years apart. Compare them at the same age to sketch somebody who does not exist yet.',
    definition:'The future user method builds a persona for a later year by comparing two generations at the same age.',
    overview:['Say that your users are 34 today, and that your product will take twelve years. The people who will be 34 by then are 22 now, so you can go and meet them.','First ask today’s 34-year-olds what their life was like at 22. Then meet today’s 22-year-olds. What is the same belongs to the age. What is different belongs to the generation, and may stay with them.','The result is a reasoned sketch, not a forecast.'],refs:{0:[1],1:[1],2:[1]},
    when:['Working on something slow, such as buildings, vehicles, or public services.','A team describes the future with today’s customers in it.','Giving a future scenario a believable person.'],note:'Separating age from generation from two groups of people is a guess. Income, place, and events matter too.',
    how:[['Fix the years first','Write down the launch year, the age, and the gap between them.'],['Interview both groups','Ask about homes, money, work, tools, and what they worry about.'],['Sort the differences','Same age and same answer: probably life stage. Same age and different answer: possibly generation.'],['Draw the fourth person','Carry the generation’s habits into the later stage of life.'],['Make a second version','One where your most important assumption is wrong.']],
    access:['Include changes in ability. People and their eyesight, hearing, and hands change over time.','Avoid generation labels as explanations. They hide large differences within each group.'],
    related:['personas','futures-cone','scenarios','lead-users'],sources:[book('34')]});

  entry({slug:'stakeholder-map',title:'Stakeholder map',category:'Research & synthesis',glyph:'group',
    aliases:['stakeholders','power interest matrix','mendelow','influence map','actors map','who decides'],
    description:'Put everyone on the table. See who is connected to whom, and then who has power and who only has to live with the result.',
    definition:'A stakeholder map shows the people a project depends on or affects, how they are related, and what they want from it.',
    overview:['The Playbook suggests a very physical version: figures on a large sheet of paper, with string for the relationships. Moving a figure starts better conversations than a list does.','A second common form is a grid of power and interest, which shows whom to involve closely and whom to keep informed.','The grid has a blind spot. People with little power can be the ones most affected, so check that corner first instead of last.'],refs:{0:[1],1:[2]},
    when:['At the start, to find out whom you have forgotten.','A good idea keeps stopping, and nobody knows where.','Planning whom to interview, invite, or inform.'],note:'Maps with names and opinions are sensitive. Do not leave them on a wall or in a shared folder.',
    how:[['Put the people who use it in the middle','The person who pays is rarely the person who lives with the result.'],['Draw the relations','Who helps whom? Who can say no? Who never meets?'],['Ask what each one gains and loses','Resistance usually has a reason that you can learn.'],['Turn affected people into participants','The earlier they join, the less you need to convince them.'],['Look again later','Power and interest move while the project goes on.']],
    access:['Include people who represent disabled users, and involve them before decisions are made.','Label the lines and the areas in words. Colour alone will not show who supports the project.'],
    related:['thinking-maps','groan-zone','expert-stakeholder-interviews'],sources:[book('258'),S.stake]});

  entry({slug:'point-of-view',title:'Point of view & “How might we”',category:'Research & synthesis',glyph:'comprehension',
    aliases:['pov','hmw','how might we','problem statement','insight statement','needs statement','reframe','synthesis','user needs because'],
    description:'Pick an insight and set how wide the question should be. One of the three widths opens a door.',
    definition:'A point of view says who needs what, and the surprising reason why. “How might we” turns it into a question that a team can answer with ideas.',
    overview:['A common form is: this person needs this, because of this insight. The last part does the work. Without a surprise in it, the sentence only repeats what everybody knew.','The question that follows can be too narrow, with a solution already inside, or so wide that every idea fits.','Expect to rewrite it. In the Playbook, every point of view is a starting point for the next round and not a conclusion.'],refs:{0:[1],1:[2],2:[3]},
    when:['After research, when there are many notes and no direction.','Before a brainstorming session, so that everybody answers the same question.','Checking whether a brief is based on a need or on a wish to build something.'],
    how:[['Name one person','A question for everyone produces ideas for no one.'],['Use a verb for the need','“Needs to know when to come down” leaves more room than “needs an app”.'],['Look for the surprise','If the reason does not make anyone say “oh”, go back to the notes.'],['Take the solution out','Ask what the solution was for, and write that instead.'],['Write several','Try five questions from the same insight and compare the ideas they produce.']],
    access:['Ask “how might we make it possible for everyone to…” early, and see which insights change.','Write the question where everyone can see it, and read it aloud.'],
    related:['why-how-ladder','brainstorming','jobs-to-be-done','reframing'],sources:[book('87–88'),S.hmw,book('87')]});

  entry({slug:'nine-windows',title:'Nine windows',category:'Research & synthesis',glyph:'grid',
    aliases:['9 windows','9-window tool','system operator','triz','altshuller','zoom in zoom out','past present future','subsystem super-system'],
    description:'A washing machine seen through nine windows: its parts, itself, and its surroundings, in the past, now, and later.',
    definition:'Nine windows is a grid that moves a subject in two directions: from its parts to its surroundings, and from the past to the future.',
    overview:['The middle window holds the thing you are working on. Rows zoom in to its parts and out to everything around it. Columns go back and forward in time.','It comes from TRIZ, a collection of problem-solving tools that began with Genrich Altshuller’s study of patents.','Teams tend to stay in the middle window. The corners are where they find a problem that is easier to solve somewhere else, or earlier.'],refs:{0:[1],1:[2]},
    when:['Improving something so familiar that nobody questions it.','A problem keeps coming back, because its cause lies outside the product.','Looking for a longer history or a longer future than a normal brief has.'],
    how:[['Fill the middle row first','What did people use before, and what might come next?'],['Then zoom in','Which part changed most, and which part is still waiting to change?'],['Then zoom out','Which room, habit, rule, or network does it belong to?'],['Ask in every window','Could the problem be solved here instead?'],['Take care with “past”','It can mean a century ago, or the minute before use. Choose one and stay with it.']],
    access:['Use row and column headings, so that the grid also works as a table.','Describe what changes between windows. A small picture alone rarely says it.'],
    related:['futures-cone','thinking-maps','seeing-as'],sources:[book('85–86'),S.windows]});

  entry({slug:'brainstorming',title:'Brainstorming in rounds',category:'Ideation & making',glyph:'moodboard',
    aliases:['brainstorm','brain dump','ideation','brainwriting','reverse brainstorming','problem reversal','worst idea','depth of ideas','alex osborn','creativity'],
    description:'Get a heavy basket up four floors. Four rounds, from the ideas everybody has to the ones nobody expected.',
    definition:'Brainstorming collects many ideas for one question before any of them is judged. Splitting it into rounds helps a group get past the obvious.',
    overview:['The first ideas are the ones people brought with them. The Playbook lets a group empty its head first, and starts the real search afterwards.','A useful trick is to flip the question and ask how to make things worse, then turn each answer round. Another is to go deeper into one idea and ask how many ways there are to do just that.','A group that talks in turn produces fewer ideas than the same people working alone. In Diehl and Stroebe’s experiments, waiting for others to finish explained most of the loss. Write alone first and share afterwards.'],refs:{0:[1],1:[2],2:[3]},
    when:['You have a clear question and need choices.','A team keeps returning to the same solution.','Including people who would not normally be asked for ideas.'],note:'“Light” and “cheap” are requirements and not ideas. Ask “how would it do that?” until you could draw the answer.',
    how:[['Write first, talk second','Five quiet minutes give everybody the same chance.'],['Empty the head','Collect the obvious ideas quickly and put them to one side.'],['Change the question','Flip it, exaggerate it, or borrow another profession’s point of view.'],['Pick one and go deeper','Find five versions of it before you move on.'],['Judge later','Take a break between collecting and choosing.']],
    access:['Share the question in advance, so that people can think in their own time.','Accept drawn, spoken, and typed ideas, and read all of them aloud.'],
    related:['scamper','sorting-ideas','point-of-view','groan-zone'],sources:[book('91–92'),book('93–94'),S.storm]});

  entry({slug:'scamper',title:'SCAMPER',category:'Ideation & making',glyph:'shapes',
    aliases:['substitute combine adapt modify put to other uses eliminate rearrange','osborn checklist','bob eberle','idea checklist','creativity technique'],
    description:'One laundry basket, seven verbs. Each letter turns it into something else.',
    definition:'SCAMPER is a checklist of seven verbs for changing something that exists: substitute, combine, adapt, modify, put to other uses, eliminate, and rearrange.',
    overview:['It is easier to change something than to begin with nothing. Each verb asks for one definite kind of change, so there is always a next thing to try.','Many of the questions go back to Alex Osborn, who is known for brainstorming. Bob Eberle arranged them as SCAMPER.','Not every letter suits every subject. The Playbook’s advice is simple: leave out the ones that do not fit.'],refs:{0:[1],1:[2],2:[1]},
    when:['Improving an existing product, service, form, or routine.','A brainstorming session has slowed down.','Working alone and needing somebody to ask the next question.'],note:'SCAMPER varies what is already there. To question whether the thing should exist at all, use a dark horse prototype or reframe the problem.',
    how:[['List the parts first','Material, shape, users, place, order, price. Each one can be changed.'],['Give each verb two minutes','Move on even if a letter stays empty.'],['Draw the result','A quick sketch shows whether the change means anything.'],['Combine two letters','The second change often makes the first one interesting.']],
    access:['Try “substitute” on the senses: what if this had to work without seeing, hearing, or gripping?','Use “eliminate” to remove a barrier, and not a support that somebody needs.'],
    related:['brainstorming','seeing-as','rapid-prototyping'],sources:[book('96'),S.scamper]});

  entry({slug:'sorting-ideas',title:'Sort, vote, choose',category:'Ideation & making',glyph:'mapping',
    aliases:['affinity diagram','affinity mapping','clustering','dot voting','dotmocracy','prioritise ideas','impact effort','idea selection','post-its'],
    description:'Twelve notes on a wall. Group them, vote on them, and see why the most popular note is not always the one to build.',
    definition:'Sorting and voting turn a wall of ideas into a few groups, and then into a choice that the team can explain.',
    overview:['Grouping comes first. People sort notes that belong together and only then give each group a name. The discussion about where a note belongs is where a shared understanding forms.','Dot voting is quick and fair, and it shows what a group likes. It does not show what will work. Placing the favourites by effect and effort adds the missing question.','Keep one place for ideas that are strange and interesting. They lose every vote and sometimes win the project.'],refs:{0:[2,1],1:[1]},
    when:['After a brainstorming session, or after interviews.','A group has more ideas than it can discuss one by one.','A decision needs to be understood by people who were not there.'],
    how:[['Sort in silence for a few minutes','It keeps one voice from naming all the groups.'],['Name the groups afterwards','A name given early pulls notes towards it.'],['Decide what a vote means','“Most useful to Sam” gives another result than “most fun”.'],['Vote at the same time','People follow the dots that are already there.'],['Write down why','One sentence for each idea that you keep, and for the hardest one you leave.']],
    access:['Read the notes aloud and number them, so that people can vote without reaching or reading the wall.','In a digital board, check that notes can be moved with a keyboard, or let somebody move them on request.'],
    related:['brainstorming','card-sorting','assumption-mapping','thinking-maps'],sources:[book('98–100'),S.affinity]});

  entry({slug:'thinking-maps',title:'Mind, concept & system maps',category:'Research & synthesis',glyph:'layers',
    aliases:['mind map','concept map','systems map','system map','giga map','gigamap','systems thinking','cognitive map','causal loop'],
    description:'The same laundry room drawn as three maps. One lists, one explains, and one shows why the trouble keeps coming back.',
    definition:'A mind map branches out from one topic, a concept map names how ideas are related, and a system map shows what influences what.',
    overview:['A mind map is a tree. It is fast, and it is good for emptying your head. It cannot show that two branches affect each other.','In a concept map the lines carry words, so every connection can be read as a sentence. It takes longer, and the Playbook expects at least three attempts.','A system map follows flows and influences. When the arrows form a circle you have found a feedback loop, which explains why a situation keeps getting worse, or why it stays the same whatever you do.'],refs:{0:[1,2],1:[1,2],2:[1,3]},
    when:['Mind map: starting out, taking notes, or planning a text.','Concept map: explaining a subject, or finding out where the team disagrees.','System map: a problem with many causes, or a fix that made things worse.'],note:'A very large map helps the people who drew it. Make a smaller one for everybody else.',
    how:[['Choose by your question','What is there? How does it hang together? What makes it change?'],['Write on the lines','A line without a word can mean anything.'],['Look for circles','Follow the arrows and see whether you come back to where you began.'],['Mark where you can act','One small change inside a loop can matter more than a large one outside it.'],['Draw it again','The second version is where the thinking happens.']],
    access:['Give the map as a list of sentences too: “full machines lead to earlier queues”.','Do not separate kinds of lines by colour alone. Use dashes, arrows, or words.'],
    related:['stakeholder-map','nine-windows','user-journeys'],sources:[book('104'),S.maps,book('215')]});

  entry({slug:'bodystorming',title:'Bodystorming',category:'Ideation & making',glyph:'group',
    aliases:['role play','acting out','experience prototype','embodied design','service walkthrough','enactment','body storming'],
    description:'Stop talking and act it out. Tape on the floor and a full basket find problems that the meeting could not.',
    definition:'Bodystorming means acting out a situation with your own body, in the real place or a rough copy of it, to find ideas and problems.',
    overview:['A plan on paper says that a door is 80 centimetres wide. Carrying a basket through it tells you that you have no hand left for the handle.','The Playbook lists it beside role play as a kind of prototype for physical experiences. Nothing has to be built. Tape, chairs, and boxes are enough.','A 2003 paper by Oulasvirta, Kurvinen and Kankainen describes trying it at the original place, or somewhere similar to it.'],refs:{1:[1],2:[2]},
    when:['Designing rooms, services, tools, or anything used while moving.','An idea sounds good but nobody can picture it.','Before building a life-sized prototype.'],note:'Pretending to have a disability does not show what living with one is like. Work with people who know, and pay them.',
    how:[['Mark the space','Tape the walls, doors, and machines on the floor at full size.'],['Use real weight','An empty basket teaches you very little.'],['Play it without explaining','Let one person act while the others watch and write.'],['Stop at every “oh”','Try three other ways from that moment, straight away.'],['Swap roles','The person who waits sees something else than the person who washes.']],
    access:['Taking part must be voluntary. Offer directing, watching, and writing as equal roles.','Clear the floor and use tape that nobody can trip on.'],
    related:['life-sized-prototype','body-percentiles','reflection-in-action','virtual-worlds'],sources:[book('112'),S.body]});

  entry({slug:'feedback-capture-grid',title:'Feedback capture grid',category:'Evaluation & learning',glyph:'comprehension',
    aliases:['i like i wish what if','feedback grid','likes wishes questions ideas','plus delta','test notes','critique','retrospective'],
    description:'Six things people said after a test. Put each one in the right corner and see what to do next.',
    definition:'The feedback capture grid sorts reactions into four corners: what worked, what could be better, questions, and new ideas.',
    overview:['Notes from a test usually become one long list in which praise, complaints, and suggestions look the same. Four corners make you decide what kind of remark each one is.','The corner tells you what to do. Keep what worked. Change what did not. Find out about the questions. Save the ideas for later.','It also works for feedback between colleagues. “I like” and “I wish” keep the tone friendly while the content stays honest.'],refs:{0:[1,2],2:[3]},
    when:['During or right after a prototype test.','A design review where people speak at the same time.','Ending a project round and choosing what to change.'],note:'An empty corner is information. No questions at all may mean that nobody dared to ask.',
    how:[['Write what was said','Keep the person’s words. Interpret them later.'],['Treat a solution as an idea','“Add a bell” goes under ideas. Then ask what the bell was for, and write that as a wish.'],['Do not defend','Say thank you and write. Explaining the prototype ends the feedback.'],['Compare several grids','A remark that returns in three of them matters more than a loud one.'],['Take one thing from each corner','Four small steps make a plan for the next version.']],
    access:['Collect feedback in writing, speech, and drawing. Speaking up in a group is hard for many people.','Name the corners in words. Symbols such as plus and delta need explaining.'],
    related:['comprehension-testing','iterative-design','judging-a-move','test-and-learning-cards'],sources:[book('123'),S.grid,book('43, 115')]});

  articles.push({slug:reading.slug,title:reading.title,author:reading.author,format:'Book',edition:'Wiley, 2018. Page numbers follow the printed pages of the English paperback edition, ISBN 978-1-119-46747-2.',originalUrl:page,collection:'Readings',entryType:'Book',kind:'reading',glyph:'book',category:'Reading library',
    description:'A workshop handbook for design thinking, with techniques for each phase from first interview to final prototype.',
    definition:'The Playbook follows three invented people who use design thinking at a company, at a university, and in a start-up, and explains the techniques they need on the way.',
    aliases:['Michael Lewrick','Patrick Link','Larry Leifer','design thinking','Book','workshop'],related:['design-thinking-cycle','prototype-path','point-of-view','scamper','feedback-capture-grid'],
    sources:[['Lewrick, Link & Leifer: The Design Thinking Playbook',page]],checked:'23 December 2026',
    visual:{src:'assets/readings/design-thinking-playbook.svg',alt:'Six linked circles, from an eye and a speech bubble to a cardboard model and a tick.',caption:'Designpedia illustration, not the book’s cover.',url:page,original:true},
    sections:[
      {id:'overview',title:'About this reading',paragraphs:['The first part goes through the design thinking phases one at a time, with instructions that can be used in a workshop. The second part is about the conditions around it: rooms, teams, drawing, stories, and facilitation. The third part connects design thinking with systems thinking, business models, and data.'],paragraphRefs:{0:[1]}},
      {id:'chapters',title:'Chapter guide',items:[
        ['1.1–1.2 People and process','Personas and knowing where you are. See Empathy map, AEIOU, Jobs to be done, Hook canvas, Future user, Design thinking cycle, Open up, groan, close down, and From first idea to final prototype.'],
        ['1.3 The problem statement','See Why–how ladder.'],
        ['1.4–1.5 Needs and empathy','See Lead users, and Customer interviews.'],
        ['1.6 The right focus','See Point of view & “How might we”, and Nine windows.'],
        ['1.7–1.8 Ideas','See Brainstorming in rounds, SCAMPER, Sort, vote, choose, and Mind, concept & system maps.'],
        ['1.9–1.10 Prototypes and tests','See Bodystorming, Feedback capture grid, and the Experiments topic.'],
        ['2.1–2.2 Rooms and teams','See A room for making things, and T-shaped skills.'],
        ['2.3–2.4 Drawing and stories','See Graphic recording, Story arc, Stories from a suitcase, Simulating an impairment, and Backcasting.'],
        ['2.5 Facilitation','See World café, and Open up, groan, close down.'],
        ['2.6–2.7 Organisations and foresight','Mostly about how companies change. See Futures cone and Backcasting for the methods.'],
        ['3.1 Systems','See Feedback loops & delays, and the system map in Mind, concept & system maps.'],
        ['3.2–3.4 Business models and ecosystems','See Service blueprint, Value exchange map, and Stakeholder map. The book’s lean canvas is a close relative of the Business model canvas.'],
        ['3.5–3.8 Robots, AI, and data','Not documented. Much of it describes the technology of 2018.']]},
      {id:'read-with',title:'Questions to read with',bullets:['Which techniques help you learn something new, and which mostly help a group agree?','Who is in the room in the examples, and who is only talked about?','Where does the book name its sources? Several well-known models appear without their origin.']},
      {id:'scope',title:'Scope of this guide',paragraphs:['All three parts were read for these entries. The explanations, examples, and drawings are our own, so the book’s templates and illustrations are worth seeing in place.','Techniques that Designpedia already covered, such as personas, storyboards, A/B testing, and the product box, were not added a second time. Company strategies, job roles, and named frameworks for sale were also left out. The book’s claims about brain halves and about what the limbic system decides were left out, because it gives little evidence for them.']}
    ]});
})();
