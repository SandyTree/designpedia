/* Reflective practice: ideas from Donald A. Schön, The Reflective Practitioner, mainly chapter 3 on designing. In our own words, with our own examples.
   Demos live in reflective-demos.js. */
(() => {
  const {articles}=window.Designpedia;
  const page='https://www.routledge.com/The-Reflective-Practitioner-How-Professionals-Think-in-Action/Schon/p/book/9781857423198';
  const book=pages=>[`Donald A. Schön: The Reflective Practitioner (1983), ${/[–,]/.test(pages)?'pp.':'p.'} ${pages}`,page];
  const seeing=['Schön & Wiggins (1992): Kinds of seeing in designing, Creativity and Innovation Management','https://uio.no/studier/emner/matnat/ifi/IN1060/v24/pensum/schon-wiggins.pdf'];
  const reading={slug:'reading-reflective-practitioner',title:'The Reflective Practitioner',author:'Donald A. Schön',format:'Book',url:page,why:'The book this entry draws on. Chapter 3 follows a design teacher and a student through one drawing session, line by line.'};
  const entry=({overview,refs,when,note,how,access,...rest})=>articles.push({kind:'pattern',category:'Reflective practice',collection:'Methods & techniques',entryType:'Technique',checked:'23 December 2026',readings:[reading],...rest,sections:[
    {id:'overview',title:'At a glance',paragraphs:overview,paragraphRefs:refs||{}},
    {id:'when-to-use',title:'When it helps',bullets:when,note},
    {id:'decisions',title:'How to use it',items:how},
    {id:'accessibility',title:'Accessibility',bullets:access}
  ]});

  entry({slug:'reflective-conversation',title:'Conversation with the situation',collection:'Processes',entryType:'Process',glyph:'balloon',
    aliases:['reflective conversation with the situation','back-talk','situation talks back','seeing moving seeing','donald schon','schön','quist and petra','design as conversation'],
    description:'Place a small library on a hillside. Change the slope or the number of levels, and listen to what the hill says back.',
    definition:'Designing can be a conversation. You make a move, the situation answers with effects you did not plan, and you let the answer shape your next move.',
    overview:['Schön watched an architecture teacher, whom he calls Quist, help a student who was stuck. She had tried to fit her building to an awkward slope. He laid tracing paper over her drawing, put a simple geometry on the hill, and began to discover what followed from it.','A move never does only what was intended. In his drawing the level differences happened to match the height of a child, and became places to hide. A corridor-like gallery slowly turned into the main idea. Schön calls these answers the situation’s back-talk.','The conversation is reflective when the answers may change the question, and not only the solution. Later, with Glenn Wiggins, he described the rhythm as seeing, moving, and seeing again.'],refs:{0:[1],1:[2],2:[3,4]},
    when:['Sketching, modelling, coding, or writing when you do not know the answer yet.','You are stuck, and planning harder does not help.','Explaining to others why a design changed direction halfway.'],note:'Schön built this on a small number of recorded sessions. It is a careful description of skilled work, and not proof that everyone designs this way.',
    how:[['Make a move you can see','A line on paper can answer. An idea in your head cannot.'],['Ask what else it did','Look for effects that you did not intend, good and bad.'],['Say it with your hand and your voice','Quist draws and talks at the same time. Each makes the other clearer.'],['Follow what is promising','If a side effect is better than the plan, let it lead.'],['Look at the whole again','Every few moves, step back and ask what the design has become.']],
    access:['The conversation does not need a drawing. Clay, blocks, words, sound, and code can all talk back.','When you design with others, say what you see in the sketch, so that everyone can answer it.'],
    related:['reflection-in-action','reframing','start-with-a-discipline','judging-a-move','iterative-design'],sources:[book('79–85'),book('88–91, 94–95'),book('79, 131–132'),seeing]});

  entry({slug:'reflection-in-action',title:'Reflection-in-action',collection:'Glossary',entryType:'Concept',glyph:'reflection',
    aliases:['reflection on action','knowing in action','tacit knowledge','thinking on your feet','learning by doing','donald schon','schön','reflective practitioner','action-present'],
    description:'Make a pancake that goes wrong. See the moment when skill stops being automatic and thinking begins.',
    definition:'Reflection-in-action means thinking about what you are doing while you can still change it, usually because something surprised you.',
    overview:['Much skill is silent. A practised cook tilts the pan without deciding to. Schön calls this knowing-in-action: it shows in what we do, and we often cannot explain it.','A surprise interrupts it. The result is not what the hands expected, so attention turns to the action, to the outcome, and to the belief behind them. Schön’s examples include jazz musicians who listen and adjust while they play.','Reflection-on-action comes afterwards, when the work is over and there is time to look back. The time for reflecting in action may last seconds or months. It lasts for as long as acting can still make a difference.'],refs:{0:[1],1:[2],2:[3]},
    when:['Learning a craft, or teaching one.','Your routine is fast, and the results have stopped improving.','Writing about your process in a portfolio, report, or diploma.'],note:'It is not the same as evaluating at the end. The test is simple: could the thought still change what happened?',
    how:[['Notice the surprise','“That’s odd” is the signal. Stop for a breath before you repair it.'],['Ask what you expected','The gap between expected and actual shows a belief you did not know you had.'],['Try a small change now','Treat the next move as an experiment.'],['Leave a trace','A photo or one line in a notebook makes it possible to reflect again later.'],['Look back with others','Someone else may see a habit that you cannot.']],
    access:['Offer several ways to reflect: talk, voice notes, drawing, or writing.','People need different amounts of time. Do not mistake a pause for a lack of ideas.'],
    related:['reflective-conversation','judging-a-move','seeing-as','iterative-design'],sources:[book('49–54'),book('54–56'),book('61–62')]});

  entry({slug:'reframing',title:'Reframing',glyph:'panel',
    aliases:['frame experiment','problem setting','problem framing','reframe','framing','redefine the problem','problem finding','donald schon','schön'],
    description:'One queue, four ways of framing it. Move the frame, and both the problem and the answer change.',
    definition:'Reframing means describing a situation in a new way, so that different things matter and different moves become possible.',
    overview:['Problems do not arrive ready-made. Somebody chooses what to look at and what to leave out. Schön calls this problem setting, and argues that it matters as much as problem solving.','When his student is stuck, the teacher does not solve her problem. He sets another one. She asks how the building could follow the slope. He asks what happens if the building brings its own order.','A new frame is an experiment. You cannot know beforehand that it is right, so you act as if it were and see what it leads to.'],refs:{0:[1],1:[2],2:[3]},
    when:['Every solution seems equally bad.','A group agrees on the problem suspiciously quickly.','The same fix has been tried several times.'],note:'A frame can also hide something. Ask who disappears from the picture when you use it.',
    how:[['Write down the present frame','“We see this as a problem of…” Many teams have never said it.'],['Change what is in the middle','Another person, another moment, or another scale.'],['Act as if','Spend an hour designing inside the new frame.'],['Judge it by what follows','Can you solve it? Do you like what you get? Does it hold together? Does it keep the work moving?'],['Keep the old one','You may want to go back, and the comparison is useful in a presentation.']],
    access:['Try the frame “the place is the barrier” instead of “the person has a limitation”.','Describe each frame in one plain sentence, and do not depend on a metaphor alone.'],
    related:['why-how-ladder','point-of-view','reflective-conversation','prototype-path'],sources:[book('39–40'),book('85, 93–95'),book('63, 131–136')]});

  entry({slug:'judging-a-move',title:'Judge a move by all its effects',glyph:'hypothesis',
    aliases:['move testing','exploratory experiment','hypothesis testing','unintended consequences','happy accident','what if','on-the-spot experiment','donald schon','schön'],
    description:'Change a poster and ask two questions. Did it do what you meant? And do you like what you got?',
    definition:'A design move can be judged twice: by whether it did what you intended, and by whether you like everything that came with it.',
    overview:['Schön separates three kinds of experiment. Exploring means acting to see what happens. Testing a move means trying to get a certain result. Testing a hypothesis means finding out which explanation is right.','A designer’s move is often all three at once. That is why “did it work?” is too small a question. A move can fail and give you something better, or succeed and spoil something else.','The four combinations call for different responses. Only two of them really demand that you stop and think.'],refs:{0:[1],1:[2],2:[3]},
    when:['Working through many quick versions.','A mistake looks interesting, and you are not sure if you may keep it.','A change did its job, and still something feels wrong.'],note:'Liking the result is a fair test for a sketch. It is not enough for claims about other people. Test those with them.',
    how:[['Say what you intend','One short sentence before the move, or there is nothing to compare with.'],['Look at everything that changed','Not only at the part you were working on.'],['Keep a good accident','Then find out why it works, so that you can do it again.'],['Trace a bad success','The idea was right, but its reach was wider than you thought.'],['Stop when it is good enough','A designer does not have to rule out every other explanation. A researcher does.']],
    access:['Include access among the effects you check. A bolder layout may have moved the reading order.','Keep earlier versions, so that nobody has to depend on memory to compare.'],
    related:['reflection-in-action','feedback-capture-grid','hypotheses','rapid-prototyping'],sources:[book('145–147'),book('146–148'),book('153–156')]});

  entry({slug:'design-domains',title:'Twelve design domains',glyph:'layers',
    aliases:['normative design domains','design language','lenses','checklist','programme siting form scale cost precedent','architecture','design vocabulary','donald schon','schön'],
    description:'Look at one small library through twelve lenses, and ask the same twelve questions of a screen.',
    definition:'Design domains are the different things a designer can talk about in the same drawing, such as use, form, scale, and cost.',
    overview:['Listening to one design session, Schön sorted the words he heard into twelve domains. Each has its own vocabulary and its own idea of what is good.','A single move usually crosses several of them. A wall can hold up the earth, mark a level, and become a place to sit.','The domains that nobody mentions are just as telling. In his session cost never came up, and structure was mentioned once. That showed what the teacher cared about at that early stage.'],refs:{0:[1],1:[2],2:[2]},
    when:['Preparing or giving a critique.','Feedback keeps circling around the same two subjects.','Learning the language of a design field.'],note:'The list describes one conversation about architecture. The questions for a screen are Designpedia’s own translation.',
    how:[['Take one drawing','Go through the lenses one by one, with a sentence for each.'],['Mark the silent ones','Decide whether they can wait or have been forgotten.'],['Find a move that crosses','The strongest ideas answer in several domains at once.'],['Order them for this phase','Early on, use and space. Later, structure and cost.'],['Make your own list','Collect the words your team uses and sort them.']],
    access:['Add access as a lens of its own, or ask about it in every domain.','Explain the special words. A shared vocabulary can also shut people out.'],
    related:['reflective-conversation','six-steps','judging-a-move'],sources:[book('95–98'),book('98')]});

  entry({slug:'start-with-a-discipline',title:'Set a rule, then break it',glyph:'grid',
    aliases:['begin with a discipline','grid','constraint','unit and whole','impose order','break the grid','what if','donald schon','schön','quist'],
    description:'The same poster with no rule, a strict rule, one break, and too many. Turn the grid on and see where it holds.',
    definition:'Give an unclear situation a simple order of your own, follow it far enough to see what it does, and then depart from it where you have a reason.',
    overview:['The teacher in Schön’s chapter advises starting with a discipline, even an arbitrary one, because it can be broken open later. A muddle gives you nothing to respond to. A rule does.','Every choice that follows the rule has consequences for the next one. Schön describes a web of “if this, then that”. You begin with great freedom and gradually become bound by your own choices.','The same teacher moves between the part and the whole, again and again. A detail can be right by itself and still ruin the idea.'],refs:{0:[1],1:[2],2:[3]},
    when:['A blank page, or material with no order in it.','A layout is correct and lifeless.','Many people are making parts of the same thing.'],
    how:[['Pick a simple rule','Three columns, one angle, two colours, or a beat of five seconds.'],['Follow it further than feels natural','You learn what it can do when you push it.'],['Break it once, on purpose','One exception gets attention. Five exceptions are a new muddle.'],['Say why','“This crosses the grid because it is the only thing that moves.”'],['Zoom in and out','Work on the part, then check the whole, then go back.']],
    access:['Keep the reading order logical when an element leaves the grid.','A rule for spacing and headings also helps people who navigate by structure.'],
    related:['layout-types','reflective-conversation','comic-page-layouts','judging-a-move'],sources:[book('85, 93'),book('98–101'),book('92–93, 102')]});

  entry({slug:'seeing-as',title:'See it as something else',glyph:'shapes',
    aliases:['seeing-as','repertoire','exemplar','precedent','analogy','metaphor','design references','thomas kuhn','donald schon','schön'],
    description:'A stair is a stair. Now see it as a seat, a shelf, a stage, and a stream.',
    definition:'Seeing-as means treating an unfamiliar situation as a version of one you know, and letting the comparison suggest what to do.',
    overview:['Experienced designers carry a repertoire: places they have been, projects they have made, solutions they have seen. Schön suggests that they meet a new case by seeing it as one of these.','The likeness comes first and the reasons come later. That is why a reference can feel right before you can say what the two things share.','The old case is a starting point and not a template. What does not fit is often the most useful part, because it shows what is special here.'],refs:{0:[1],1:[2],2:[3]},
    when:['Beginning something of a kind you have not made before.','Explaining an idea to someone from another field.','Building a collection of references, and wanting to use it for more than decoration.'],note:'Borrowed forms can carry meanings with them. Find out where a reference comes from before you use it, especially when it belongs to a culture that is not yours.',
    how:[['Say “this is like…” quickly','Collect five likenesses before you examine any of them.'],['Do as you would there','What would you do if it really were a stage?'],['List what does not fit','The differences tell you what this situation needs.'],['Feed the repertoire','Collect with a note on what you noticed. A picture without one is soon forgotten.']],
    access:['Not everyone shares your references. Add a sentence that says what the likeness is.','Collect examples made by and for disabled people, so that they are part of what you see with.'],
    related:['scamper','moodboards','nine-windows','design-inspiration'],sources:[book('137–138'),book('138–140'),book('138–140')]});

  entry({slug:'virtual-worlds',title:'Sketches & models as small worlds',glyph:'prototype',
    aliases:['virtual worlds','sketch','model','scale model','representation','simulation','what a prototype shows','fidelity','sketching','donald schon','schön'],
    description:'One reading corner as a sketch, a section, a model, and tape on the floor. Each shows something, and each keeps quiet about something.',
    definition:'A sketch or model is a small world where you can try moves quickly and take them back, as long as you remember what it leaves out.',
    overview:['Schön calls the sketchpad a virtual world, long before the phrase meant headsets. Moving a hill takes months. On paper it takes a second, and another sheet undoes it.','These worlds work because they simplify. You can slow down, repeat, and change one thing at a time. The same simplification is the risk: a drawing says nothing about wind, noise, cost, or the smell of a room.','Part of a designer’s skill is choosing the right world for the question, and knowing how far to trust it.'],refs:{0:[1],1:[1,2],2:[2]},
    when:['Choosing between a sketch, a model, a prototype, and a full-size test.','People react to the drawing and not to the idea.','Something worked on the screen and failed in the room.'],
    how:[['Start with the question','Is it about shape, order, size, feeling, or behaviour?'],['Pick the cheapest world that can answer','A strip of tape answers “does it fit?” better than a rendering does.'],['Write down what is missing','Keep a short list beside the drawing.'],['Change worlds','Move the same idea to another medium. Something new will show up.'],['Go back to the real place','Take the sketch there and compare.']],
    access:['Provide something to touch or a spoken walkthrough. Plans are hard to read for many people, sighted or not.','Do not use a medium that shuts out the people whose answer you need.'],
    related:['rapid-prototyping','prototype-path','bodystorming','life-sized-prototype'],sources:[book('157–158'),book('158–159')]});

  articles.push({slug:reading.slug,title:reading.title,author:reading.author,format:'Book',edition:'First published in 1983. Page numbers follow the Basic Books paperback; other editions may differ.',originalUrl:page,collection:'Readings',entryType:'Book',kind:'reading',glyph:'book',category:'Reading library',
    description:'How skilled people think while they work, shown through architecture, psychotherapy, engineering, planning, and management.',
    definition:'Schön argues that skilled work is more than applying theory. People think with their materials, get surprised, and change the problem as they go.',
    aliases:['Donald Schön','Donald Schon','Book','reflective practice','design theory','epistemology of practice'],related:['reflective-conversation','reflection-in-action','reframing','design-domains','virtual-worlds'],
    sources:[['Donald A. Schön: The Reflective Practitioner',page],seeing],checked:'23 December 2026',
    visual:{src:'assets/readings/reflective-practitioner.svg',alt:'A hand draws three stepped blocks on a hill, and a curved arrow runs from the drawing back to the hand.',caption:'Designpedia illustration, not the book’s cover.',url:page,original:true},
    sections:[
      {id:'overview',title:'About this reading',paragraphs:['Schön begins with a criticism. Professions were taught as if practice meant applying science to clear problems, while real situations are uncertain, unique, and full of conflicting values.','He then looks closely at how skilled people cope. The chapter on design is the clearest example, and the most useful one for Designpedia. It follows a twenty-minute conversation over a student’s drawings.'],paragraphRefs:{0:[1],1:[1]}},
      {id:'chapters',title:'Where the ideas are',items:[
        ['Chapter 2. From technical rationality to reflection-in-action','See Reflection-in-action.'],
        ['Chapter 3. Design as a reflective conversation with the situation','See Conversation with the situation, Reframing, Set a rule, then break it, and Twelve design domains.'],
        ['Chapter 5. The structure of reflection-in-action','See Judge a move by all its effects, See it as something else, and Sketches & models as small worlds.']]},
      {id:'read-with',title:'Questions to read with',bullets:['The teacher speaks far more than the student. What might she have discovered if he had asked more?','Which parts describe all skilled work, and which belong to architecture teaching in one time and place?','Who else takes part in a design today, and would the conversation still have only two voices?','When did your own material last answer back?']},
      {id:'scope',title:'Scope of this guide',paragraphs:['Chapters 3 and 5 were read closely, together with the pages in chapter 2 that introduce the main terms. The other professions were not covered. The explanations are our own, and so are the hillside library and the other examples.']}
    ]});
})();
