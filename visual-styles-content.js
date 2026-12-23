/* Icon types, illustration styles, and game icons. Demos live in visual-styles-demos.js. Pictures are made by scripts/draw-style-examples.cjs and scripts/render-style-examples.py. */
(() => {
  const {articles}=window.Designpedia;
  const S={
    iconscout:['Iconscout: Icon styles guide','https://iconscout.com/blog/icon-styles-guide'],
    apple:['Apple Human Interface Guidelines: Icons','https://developer.apple.com/design/human-interface-guidelines/icons'],
    nng:['Nielsen Norman Group: Icon usability','https://www.nngroup.com/articles/icon-usability/'],
    fluentStory:['Microsoft Design: Designing in the Open(Source)','https://microsoft.design/articles/designing-in-the-opensource/'],
    fluent:['Microsoft: Fluent Emoji, MIT licence','https://github.com/microsoft/fluentui-emoji'],
    linearity:['Linearity: Illustration styles guide','https://www.linearity.io/guide/illustration-styles'],
    goodspeed:['Elizabeth Goodspeed, It’s Nice That (2026): “What aesthetic is this?”','https://www.itsnicethat.com/articles/elizabeth-goodspeed-whats-in-a-name-categorising-aesthetics-creative-industry-190526'],
    ukiyo:['V&A: Japanese woodblock prints (ukiyo-e)','https://www.vam.ac.uk/articles/japanese-woodblock-prints-ukiyo-e'],
    whiplash:['V&A: The whiplash','https://www.vam.ac.uk/articles/the-whiplash'],
    deco:['Tate: Art deco','https://www.tate.org.uk/art/art-terms/art-deco'],
    clear:['Paul Gravett: Hergé & the clear line','https://paulgravett.com/articles/article/herge_the_clearline'],
    memphis:['Design Museum: Memphis','https://designmuseum.org/memphis'],
    corporate:['Wikipedia: Corporate Memphis','https://en.wikipedia.org/wiki/Corporate_Memphis'],
    aero:['Consumer Aesthetics Research Institute: Frutiger Aero','https://cari.institute/aesthetics/frutiger-aero'],
    vapor:['AIGA Eye on Design: Vaporwave is dead, long live vaporwave','https://eyeondesign.aiga.org/vaporwave-is-dead-long-live-vaporwave/'],
    riso:['QB Centre: Risograph','https://qbcentre.org.uk/glossary/risograph'],
    stack:['Guild Wars 2 Wiki: Effect stacking','https://wiki.guildwars2.com/wiki/Effect_stacking'],
    effects:['Guild Wars 2 Wiki: Effect icons','https://wiki.guildwars2.com/wiki/Category:Effect_icons'],
    crowd:['League of Legends Wiki: Crowd control','https://wiki.leagueoflegends.com/en-us/Crowd_control'],
    xbox:['Xbox Accessibility Guideline 103: Additional channels for visual and audio cues','https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/103'],
    rules:['Iuliana U, Game Developer (2020): Icon design rules you should know','https://gamedeveloper.com/design/icon-design-rules-you-should-know']
  };
  const section=(id,title,rest)=>({id,title,...rest});
  const entry=({overview,overviewRefs,when,whenRefs,note,decisions,access,accessRefs,...rest})=>articles.push({kind:'pattern',checked:'22 December 2026',...rest,sections:[
    section('overview','At a glance',{paragraphs:overview,paragraphRefs:overviewRefs||{}}),
    section('when-to-use','When it helps',{bullets:when,bulletRefs:whenRefs||{},note}),
    section('decisions','Design decisions',{items:decisions}),
    section('accessibility','Accessibility',{bullets:access,bulletRefs:accessRefs||{}})
  ]});

  entry({slug:'icon-types',title:'Icon types',category:'Icons',glyph:'layers',
    aliases:['3d icons','3d rendered icons','clay icons','flat icons','outline icons','line icons','filled icons','solid','glyph','duotone','isometric','skeuomorphic','glassmorphism','glass','pixel icons','hand-drawn icons','doodle','icon styles'],
    description:'One camera, twelve kinds of icon, from a plain outline to a 3D render. Shrink them all and see which ones survive.',
    definition:'Icon types are the different ways of drawing the same symbol: as a line, a solid shape, a flat picture, a lit object, or something made by hand.',
    overview:['Most free icon libraries are outline or solid, because those shapes stay clear at small sizes and can take any text colour. Pictures with their own colour, light, and material do another job: they set a mood and hold attention at large sizes.','Style guides split the field in many ways. One published guide lists sixteen types. This page compares twelve and leaves out some that are finishes, such as gradients, stickers, and motion.','Apple makes a similar division. Interface icons use streamlined shapes and touches of colour, while app icons can use shading, texture, and highlights.','A product often needs more than one type. Microsoft’s emoji are known for their 3D look, but the team also asked for vector, flat, and monochrome versions of each one.'],overviewRefs:{1:[1],2:[2],3:[4]},
    when:['Choosing one style for a product before anyone starts drawing.','Explaining to a client why a 3D icon works on a welcome screen but not in a toolbar.','Checking whether two icon sets can live on the same page.'],note:'Pick the type from the smallest size and the busiest background you need, not from the largest and prettiest example.',
    decisions:[['Start with the size','At 16 to 24 pixels, use outline or solid. Save rendered, isometric, and glass icons for about 48 pixels and up. These numbers are rules of thumb, so test your own.'],['Decide who controls the colour','One-colour icons can follow the text and switch with dark mode. Icons with built-in colours need checking on every background.'],['Give each type one job','For example, outline for actions, solid for the selected state, and 3D for empty screens and rewards.'],['Keep light and angle the same','In a 3D or isometric set, one icon lit from the other side looks like a mistake.'],['Plan for the next hundred','A new outline icon takes a short drawing session. A new 3D icon needs modelling, lighting, and rendering in the same setup.']],
    access:['Keep a visible text label beside an icon. Few symbols are recognised by everyone, whatever their style.','Avoid fine detail in small icons, because it is hard to tell apart.','Check that the important edges have enough contrast. Pale glass and soft clay often fail on light pages.','Give meaningful icons a text alternative, and hide decorative ones from screen readers.'],accessRefs:{0:[3],1:[3],3:[2]},
    related:['icon-library','illustration-styles','game-icon-conventions','icon-recipe','iconic-abstraction'],sources:[S.iconscout,S.apple,S.nng,S.fluentStory,S.fluent]});

  entry({slug:'illustration-styles',title:'Illustration styles',category:'Illustration & aesthetics',glyph:'moodboard',
    aliases:['aesthetics','art styles','illustration map','flat illustration','line art','isometric illustration','low poly','3d illustration','clay render','paper cut','pixel art','engraving','watercolour','watercolor','risograph','ligne claire','clear line','ukiyo-e','art nouveau','art deco','memphis','corporate memphis','frutiger aero','vaporwave','visual style'],
    description:'The same lighthouse in eighteen styles, placed on a map from precise to handmade and from flat to deep.',
    definition:'An illustration style is a repeatable set of choices about line, colour, shape, depth, and texture. An aesthetic adds a time, a place, or an attitude to those choices.',
    overview:['Two kinds of label are easily mixed up. Some name a way of making a picture, such as watercolour or isometric drawing. Others name a time or movement, such as Art Deco or Frutiger Aero. The map shows both and lets you separate them.','The two directions of the map are Designpedia’s own: precise to handmade, and flat to deep. The positions are judgements about these drawings, not measurements, and one style can cover a wide area.','A name is a shortcut, and it leaves things out. Elizabeth Goodspeed argues that sorting images into aesthetics can strip away their history, authorship, and contradictions. Use the name to start a conversation, then look at real work and find out who made it.'],overviewRefs:{2:[2]},
    when:['Turning “more playful” or “less corporate” into something people can point at.','Briefing an illustrator, together with a moodboard of real references.','Finding a direction that differs from what competitors use.'],note:'These are simplified studies, all drawn or rendered by Claude for this page. They show recognisable traits, not the full range or quality of each tradition.',
    decisions:[['Describe the traits, not only the name','“Even black outline, flat colour, no shading” is a clearer brief than “like Tintin”.'],['Match the style to the message','A cheerful flat scene can feel careless beside serious news, and an engraving can make a simple app feel heavy.'],['Test the smallest and largest use','Fine hatching disappears in a thumbnail. A very plain scene can look empty across a whole page.'],['Write down the rules','Fix the palette, line weight, angle, and amount of detail so that a second illustrator can continue.'],['Treat traditions with care','Ukiyo-e and Art Nouveau come from particular places and people. Learn the context, credit your sources, and commission artists who know the tradition when it matters.']],
    access:['Describe what the picture says, not only its style, in the text alternative.','Keep text off busy pictures, or give it a solid background.','Make sure an important object stands out by lightness and not only by hue.','Avoid flashing or strong glitch effects in animated versions, and respect reduced-motion settings.'],
    related:['moodboards','pictorial-vocabulary','iconic-abstraction','icon-types','expressive-line'],sources:[S.linearity,S.goodspeed,S.ukiyo,S.whiplash,S.deco,S.clear,S.memphis,S.corporate,S.aero,S.vapor,S.riso]});

  entry({slug:'game-icon-conventions',title:'Game icon conventions',category:'Game design',glyph:'gamepad',
    aliases:['gaming icons','game ui','hud','status effects','buff','debuff','crowd control','vortex','shield break','cooldown','stacks','ability icons','skill icons','game design'],
    description:'Build a status icon, switch off its colour, and learn the small visual language that players read in the middle of a fight.',
    definition:'Game icon conventions are the shapes, frames, colours, and counters that players learn to read as “this helps me”, “this hurts me”, “how much”, and “how long”.',
    overview:['A status icon carries several messages at once. The picture says what is happening, the frame or colour says whether it is good or bad, a number says how many times it applies, and a moving edge says how long is left.','In Guild Wars 2, for example, helpful boons are yellow and harmful conditions are red. A number in the bottom right counts the applications, and the border shows the time remaining.','Players bring these habits from game to game, but the details change. The same colour can mean fire in one game and danger in another, so treat the examples here as common choices and not as a standard.'],overviewRefs:{1:[1,2]},
    when:['Designing a heads-up display where people have less than a second to look.','Making a guide, wiki, or companion app that has to match what players see in the game.','Borrowing game feedback for another product, and checking whether newcomers will understand it.'],note:'Crowd control is player language for effects that limit what a character can do, such as stuns, slows, and roots. Outside games, write the plain words.',whenRefs:{},
    decisions:[['Make the outline do the work','Each icon should be recognisable as a solid shape before you add any colour.'],['Show the action, not only the object','A shield means protection. A shield with a crack means the protection is ending. The change carries the message.'],['Use the frame for the category','Keep one frame for help and another for harm, so that players can sort a row before they read it.'],['Reserve places for numbers','Leave a quiet corner for the stack count and an edge for the timer.'],['Follow the genre, then test','Use the familiar symbol where one exists. Ask new players and experienced ones, because they will not see the same thing.']],
    access:['Never use colour as the only signal. Add a shape, pattern, symbol, or text label to anything that matters.','Pair symbols with words where there is room, such as in menus, tooltips, and guides.','Do not make shapes too similar. Recognition by shape also helps colour-blind players.','Let players enlarge the display and slow or turn off moving parts.'],accessRefs:{0:[3],1:[3],2:[4]},
    related:['icon-recipe','icon-types','visual-symbols','countdown-chips','icon-library'],sources:[S.stack,S.effects,S.xbox,S.rules,S.crowd]});
})();
