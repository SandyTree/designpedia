/* Mini games and types of gameplay. Demos live in games-demos.js. */
(() => {
  const {articles}=window.Designpedia;
  const S={
    pcgamer:['PC Gamer: How to unlock every spell in Hogwarts Legacy','https://www.pcgamer.com/uk/hogwarts-legacy-spells-guide/'],
    pressure:['Gamepressure: Hogwarts Legacy, how to learn new spells','https://gamepressure.com/hogwarts-legacy/how-to-learn-new-spells/z110853'],
    gameranx:['Gameranx: Hogwarts Legacy, Charms Class walkthrough','https://gameranx.com/features/id/440721/article/hogwarts-legacy-how-to-complete-charms-class-walkthrough/'],
    input:['Xbox Accessibility Guideline 107: Input','https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/107'],
    time:['Xbox Accessibility Guideline 116: Time limits','https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/116'],
    party:['Super Mario Wiki: List of Super Mario Party minigames','https://mariowiki.com/List_of_Super_Mario_Party_minigames'],
    crab:['Super Mario Wiki: Smash and Crab','https://www.mariowiki.com/Smash_and_Crab'],
    faces:['Super Mario Wiki: Making Faces','https://www.mariowiki.com/Making_Faces'],
    shine:['Super Mario Wiki: Time to Shine','https://www.mariowiki.com/Time_to_Shine'],
    penguin:['Super Mario Wiki: Penguin Pushers','https://www.mariowiki.com/Penguin_Pushers'],
    rpg:['Robert DellaFave, Game Developer (2014): Designing RPG mini-games (and getting them right)','https://www.gamedeveloper.com/design/designing-rpg-mini-games-and-getting-them-right-'],
    playlab:['Playlab, Tampere University: Minigames, a waste of time or a delightful diversion?','https://www.tuni.fi/playlab/minigames-a-waste-of-time-or-a-delightful-diversion'],
    mda:['Hunicke, LeBlanc & Zubek (2004): MDA, a formal approach to game design and game research','https://users.cs.northwestern.edu/%7Ehunicke/MDA.pdf'],
    genre:['Wikipedia: Video game genre','https://en.wikipedia.org/wiki/Video_game_genre']
  };
  const section=(id,title,rest)=>({id,title,...rest});
  const entry=({overview,overviewRefs,when,whenRefs,note,decisions,access,accessRefs,...rest})=>articles.push({kind:'pattern',category:'Game design',checked:'30 December 2026',...rest,sections:[
    section('overview','At a glance',{paragraphs:overview,paragraphRefs:overviewRefs||{}}),
    section('when-to-use','When it helps',{bullets:when,bulletRefs:whenRefs||{},note}),
    section('decisions','Design decisions',{items:decisions}),
    section('accessibility','Accessibility',{bullets:access,bulletRefs:accessRefs||{}})
  ]});

  entry({slug:'trace-and-time',title:'Trace-and-time mini game',glyph:'journey',
    aliases:['hogwarts legacy','spell minigame','learn a spell','rune','gesture tracing','path tracing','alohomora','quick time event','qte','draw a shape','mini game','minigame'],
    description:'Trace a rune, press at each point, and stay ahead of the red trail. Then take the game apart to see what each piece adds.',
    definition:'A trace-and-time mini game asks you to guide a marker along a shape while pressing prompts at set points, usually with something chasing you.',
    overview:['Hogwarts Legacy uses this when you learn a spell. You follow a set path with the cursor or stick and press the right button at marked points. Good timing speeds you up. A red trail sets off after you, and if it catches you, you start again.','Three simple tasks run together: steering, timing, and escaping. Each one is easy alone. The interest comes from watching two places at once.','The shape also carries meaning. You draw the sign of the spell yourself, so the lesson happens in your hand and not only in a text box. “Trace-and-time” is a working name for this page, not an established term.'],overviewRefs:{0:[1,2,3]},
    when:['Marking a special moment, such as learning a skill, opening a seal, or signing something.','Teaching a shape or a route that will matter later.','Giving a short burst of tension between slower parts.'],note:'Keep it for moments that deserve it. A ritual that is exciting once can feel like a chore the twentieth time.',
    decisions:[['Let the first seconds be calm','In the recording, the red trail appears about three and a half seconds after the first press. People can learn to steer before they have to hurry.'],['Reward good timing instead of punishing bad timing','A speed boost makes a clean press feel great. A missed press only loses time, so one slip does not end the run.'],['Show progress in one place','The emblem below the path fills from the bottom. It answers “how much is left?” without a number.'],['Use colour and place together','The path turns from gold to blue behind you, then red as the trail passes. Position tells the same story for people who cannot separate the colours.'],['Make failure cheap','Guides to the game describe no penalty except trying again. That fits a lesson, where the player should always succeed in the end.'],['End with a clear reward','The path burns away, the emblem lights up, and the new spell is named.']],
    access:['Offer a way to finish without tracing a path. Guidelines ask that content works without path-based gestures, including mouse movement.','Avoid making quick presses the only way through. Offer a simpler input, or let people skip.','Let players slow the chaser or turn it off.','Let players change the keys, and show the new key in the prompt.'],accessRefs:{0:[4],1:[4],3:[4]},
    related:['mini-games','gameplay-types','game-icon-conventions','flow','feedback'],sources:[S.pcgamer,S.pressure,S.gameranx,S.input]});

  entry({slug:'mini-games',title:'Mini games',glyph:'timer',
    aliases:['minigames','mario party','super mario party','party games','micro games','microgames','button mashing','rhythm game','memory game','quick time events','lockpicking','free for all','1 vs 3','2 vs 2','co-op'],
    description:'Six tiny games to play, each built on one skill, and the team set-ups that Super Mario Party builds around them.',
    definition:'A mini game is a short game inside a larger one, usually built on a single skill and a rule you can learn in seconds.',
    overview:['Most mini games test one thing: timing, speed, memory, rhythm, aim, or a sharp eye. Try each one above and notice how little explanation it needs.','A second choice is who plays against whom. Super Mario Party sorts most of its 80 main minigames this way: 30 for four players, and ten each for one against three, two against two, teams, and co-operation. Another ten are about rhythm.','The set-up changes the feeling more than the task does. In Smash and Crab, one player dodges for 30 seconds while three others share the controls of a giant crab. The same dodging alone would be a much quieter game.'],overviewRefs:{1:[1],2:[2]},
    when:['Changing the pace of a long game and giving players a breather.','Making a story moment something you do, such as picking a lock or cooking a meal.','Letting people of different skill levels play together.'],whenRefs:{0:[6]},note:'Outside games, the same small loops appear in onboarding, learning apps, and waiting screens. Use them where they help the task, not as decoration in its way.',
    decisions:[['Explain it in one line','If the rule needs a paragraph, split it or cut it. Let people practise before it counts.'],['Fit the world around it','A mini game can use new controls and still belong to the character and the place.'],['Treat it as a real game','It needs its own testing and polish. One designer advises adding mini games late and cutting them first if time runs out.'],['Match the penalty to the moment','A lost party game is funny. A lost hour of progress is not.'],['Do not require mastery of side games','Offer a reason to play them, but let the main story continue without them.'],['Balance uneven teams','Give the single player a simple, strong role, and make the group depend on one another.']],
    access:['Replace rapid presses with holding a button, or let people bypass that part. Try the switch in the Mash game above.','Give motion controls a button alternative.','Do not rely on sound alone for rhythm. Show the beat too.','Let people adjust or remove a time limit where the game still works without it.'],accessRefs:{0:[7],1:[7]},
    related:['trace-and-time','gameplay-types','game-icon-conventions','flow','three-needs'],sources:[S.party,S.crab,S.faces,S.shine,S.penguin,S.playlab,S.input,S.rpg]});

  entry({slug:'gameplay-types',title:'Types of gameplay',glyph:'gamepad',
    aliases:['game genres','video game genres','gameplay loop','core loop','genre','platformer','role-playing','rpg','shooter','strategy','puzzle','simulation','fighting game','racing','mda','eight kinds of fun','aesthetics of play'],
    description:'Twelve kinds of game shown by what you actually do, plus eight reasons people enjoy playing.',
    definition:'Types of gameplay group games by what players do and which challenge they face, not by story or setting.',
    overview:['A game type describes how a game is played. A shooter is still a shooter in space or in the desert. The groups are informal and overlap, and many games belong to several at once.','Each type can be read as a loop: something you do, something the game answers, and a reason to do it again. The loop is the most useful part to borrow.','Another way to sort games is by the feeling they aim for. The MDA paper separates mechanics (the rules), dynamics (what happens when people play), and aesthetics (the emotions that result), and lists eight kinds of enjoyment.'],overviewRefs:{0:[2],2:[1]},
    when:['Talking about a game idea without starting from its story or art.','Choosing which mini game or challenge suits a moment.','Borrowing a structure for learning, health, or work, and naming what you borrow.'],note:'The five filter groups and the loops are Designpedia’s own summary. They are a starting point for discussion, not an official classification.',
    decisions:[['Start with the verb','Jump, aim, plan, trade, build. If the main verb is not enjoyable, more content will not help.'],['Name the feeling you want','Two games with the same rules can aim for fellowship or for challenge. The goal decides what to polish.'],['Mix on purpose','A combination works when one part feeds the other, such as exploring to find what you need for building.'],['Respect what players expect','A familiar type brings habits about controls and symbols. Break them only where the difference matters.'],['Test the loop before the world','Grey boxes and paper are enough to find out whether people want another turn.']],
    access:['Offer separate settings for different demands, such as reaction speed, reading, and memory.','Do not lock the story behind the fastest reactions.','Explain genre words in plain language for people who are new to games.'],
    related:['mini-games','trace-and-time','game-icon-conventions','feedback-loops','hook-canvas','flow'],sources:[S.mda,S.genre,S.party]});
})();
