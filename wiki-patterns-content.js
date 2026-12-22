/* Entries drawn from templates Dora built for the Jaadugar wiki. Demos live in wiki-demos.js. */
(() => {
  const {articles}=window.Designpedia;
  const wiki=(name,label)=>['Reference design: '+label+' (Jaadugar wiki)','https://jaadugar.fandom.com/wiki/Template:'+name];
  const S={
    complex:['W3C WAI: complex images','https://www.w3.org/WAI/tutorials/images/complex/'],
    colour:['W3C: understanding use of colour','https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html'],
    hover:['W3C: understanding content on hover or focus','https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus'],
    target:['W3C: understanding minimum target size','https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html'],
    language:['W3C: understanding language of parts','https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html'],
    getty:['Getty: provenance explained','https://www.getty.edu/news/provenance-explained-why-it-matters-who-owns-art/'],
    pad:['Bederson et al. (1995): Pad++, a zoomable graphical sketchpad','https://mrl.cs.nyu.edu/publications/jvlc-96-pad/jvlc-96-pad.pdf'],
    discord:['Discord: spoiler tags','https://support.discord.com/hc/en-us/articles/360022320632'],
    window:['Merriam-Webster: window','https://www.merriam-webster.com/dictionary/window'],
    muscle:['Merriam-Webster: muscle','https://www.merriam-webster.com/dictionary/muscle'],
    penguin:['Wordorigins.org: penguin','https://www.wordorigins.org/big-list-entries/penguin']
  };
  const section=(id,title,rest)=>({id,title,...rest});
  const entry=({overview,overviewRefs,when,note,decisions,access,accessRefs,...rest})=>articles.push({kind:'pattern',checked:'22 December 2026',...rest,sections:[
    section('overview','At a glance',{paragraphs:overview,paragraphRefs:overviewRefs||{}}),
    section('when-to-use','When it helps',{bullets:when,note}),
    section('decisions','Design decisions',{items:decisions}),
    section('accessibility','Accessibility',{bullets:access,bulletRefs:accessRefs||{}})
  ]});

  entry({slug:'relationship-chart',title:'Traceable relationship chart',category:'Data visualisation',glyph:'tree',
    aliases:['family tree','genealogy','character map','kinship diagram','network','lineage','relationship map'],
    description:'Trace one person through a crowded family tree, and let the lines say which ties are certain, disputed, or adopted.',
    definition:'A traceable relationship chart shows a whole group at once, then fades everything except the connections of the person you choose.',
    overview:['A family tree has to answer two questions: who is everyone, and how is this one person connected? The full chart answers the first. Tracing answers the second without leaving the page.','The lines carry information too. In the reference design, solid lines are recorded relations, dotted ones are disputed, and separate styles mark adoption and household ties.'],overviewRefs:{1:[1]},
    when:['Families, casts, organisations, or any group where people ask “how are these two related?”','Relations that differ in kind or certainty.','Charts too dense to follow with a finger.'],note:'For fewer than about six people, a sentence or a small static diagram is usually quicker.',
    decisions:[['Fade, do not hide','Keep the rest of the chart faintly visible so the traced line still has a place in the whole.'],['Decide what counts as a line','Descent, marriage, and guardianship are different claims. Choose which ones a trace follows and say so.'],['Answer “how are these two related?”','Tracing one person still leaves the comparison to the reader. Let people pick two, and give the answer as a sentence.'],['Draw doubt','If a source is unsure, the line should look unsure. A solid line turns a guess into a fact.'],['Keep the key next to the chart','People will not remember five line styles. Name them where they are used.'],['Avoid crossings, then mark the rest','When two lines must cross, a small hop shows that they do not meet.']],
    access:['Give the same relations as a text list. A diagram needs both a short description and a full text version.','Do not separate line types by colour alone. Use dashes, dots, or labels.','Let people press to keep a trace. Hover does not work for touch, and is easy to lose.'],accessRefs:{0:[2],1:[3],2:[4]},
    related:['provenance-chain','overlapping-portraits','appearances-grid'],sources:[wiki('FamilyTree','family tree'),S.complex,S.colour,S.hover]});

  entry({slug:'provenance-chain',title:'Provenance chain',category:'Data visualisation',glyph:'chain',
    aliases:['ownership history','chain of custody','object biography','handover diagram','item history','traceability'],
    description:'Follow one object from hand to hand, through gifts, thefts, a split, a return, and a loss.',
    definition:'A provenance chain shows who has held an object, in order, how it passed between them, and who holds it now.',
    overview:['Museums use “provenance” for the ownership history of an artwork, and rarely know all of it. The same diagram suits a ring in a novel, a borrowed camera, or a dataset passed between teams.','The arrows matter as much as the people. “Given”, “stolen”, and “lent” describe very different handovers between the same two portraits.'],overviewRefs:{0:[1],1:[2]},
    when:['Objects whose history changes what they mean or what they are worth.','Stories in which an item keeps changing hands.','Shared equipment, samples, or files where someone must be responsible now.'],note:'If only the present holder matters, show one name and a date.',
    decisions:[['Make “now” obvious','Give the present holder a highlight that survives a quick glance.'],['Write the verb on the arrow','A short word such as “sold” or “inherited” does more than a colour.'],['Loop back for returns','Draw a line back to the earlier holder. A second portrait would look like a second person.'],['Draw the object','A small picture that travels along the chain is easier to follow than a coloured dot.'],['Let it branch','An object can be split or copied. Follow each part, and show where each one is.'],['Show gaps','If nobody knows what happened, end the line openly. A neat chain with a hidden gap is misleading.']],
    access:['List every handover in order as text.','Combine line style with a written label, so the type of handover never depends on colour.','Let wide chains scroll inside their own area, and make that area reachable by keyboard.'],accessRefs:{0:[3],1:[4]},
    related:['relationship-chart','derivation-chain','sparse-timeline'],sources:[S.getty,wiki('Provenance','provenance'),S.complex,S.colour]});

  entry({slug:'interactive-map',title:'Interactive story map',category:'Data visualisation',glyph:'map',
    aliases:['clickable map','image map','fog of war','hotspots','illustrated map','semantic zoom','atlas','world map'],
    description:'Lift the fog chapter by chapter on an illustrated map. Move closer for new detail, or turn it into a list of what is missing.',
    definition:'An interactive story map places clickable locations on a picture and changes what it shows according to where the reader is: in the story, in the zoom, or in the work of writing it.',
    overview:['Dots on a picture are a start. This version gives the map a point of view. It knows how far the reader has come, hides what is still ahead, and draws the route between.','Moving closer changes the content, not only the size. Researchers call this semantic zooming: an object shows a different representation of itself at each scale.','The reference design marks places that have no page yet. That turns the map into a to-do list for the people who maintain it.'],overviewRefs:{1:[1],2:[2]},
    when:['Fiction, games, history, and travel, where place and sequence belong together.','Collections with more places than a list can make memorable.','Projects where contributors need to see what is still missing.'],note:'If people need exact directions or distances, use a real mapping tool. An illustrated map trades precision for character.',
    decisions:[['Use landmarks, not pins','A lighthouse is easier to remember than the fourth blue dot. Draw each place so it is recognisable without its label.'],['Let the reader set the spoiler line','Ask how far they have read, and count what is hidden without naming it.'],['Add detail as people move closer','Start with the main places. Bring in paths, trees, and small names only when there is room.'],['Position by percentage','Place points relative to the picture, so they stay put at any width.'],['Give every place a second route','The same places should be available as ordinary buttons or links next to the map.']],
    access:['Offer the places as a list of buttons or links. A map picture needs a text version of its information.','Keep targets at least 24 by 24 pixels, or well spaced.','Mark missing places with an outline and words, not only a different colour.','Stop camera movement and drawing effects for people who ask for reduced motion.'],accessRefs:{0:[3],1:[4],2:[5]},
    related:['inline-spoiler','layout-types','progressive-disclosure'],sources:[S.pad,wiki('Interactive_map','interactive map'),S.complex,S.target,S.colour]});

  entry({slug:'appearances-grid',title:'Appearances grid',category:'Data visualisation',glyph:'cells',
    aliases:['appearance grid','appearance matrix','episode grid','presence chart','attendance grid','character appearances','heatmap'],
    description:'Give every chapter one cell and see where a character appears, is remembered, or is only mentioned.',
    definition:'An appearances grid uses one small cell for each chapter or episode, and fills it according to whether someone or something appears there.',
    overview:['A list of chapter numbers says where someone appears. A grid also shows where they do not: the long absence, the sudden return, the early cameo.','It is related to the calendar heatmap, but the cells are chapters instead of days, and the states are categories instead of amounts.'],
    when:['Characters, places, or objects across a series.','Attendance, coverage, or participation across a fixed set of sessions.','Comparing several people over the same sequence.'],note:'If “appears” needs explaining, such as a voice or a photograph, write the rule down before filling in cells.',
    decisions:[['Show the empty cells','Absence is information. Leaving out empty chapters destroys the rhythm.'],['Keep the groups visible','Small gaps between volumes or seasons help people count and find their place.'],['Limit the states','Three or four are readable. The reference design uses appearance, flashback, mention, and none.'],['Put the total in words','“22 of 24” at the end of a row is quicker than counting cells.'],['Make cells lead somewhere','Each cell can link to the chapter it stands for.']],
    access:['Do not separate states by colour alone. Add a pattern, border, or letter.','Give each cell a full name, such as “Chapter 9: is mentioned”.','Use one Tab stop for the grid and arrow keys inside it, so people do not have to tab through every chapter.'],accessRefs:{0:[2]},
    related:['calendar-heatmap','coverage-bar','relationship-chart'],sources:[wiki('Appearances','appearances'),S.colour]});

  entry({slug:'coverage-bar',title:'Coverage bar',category:'Data visualisation',glyph:'coverage',
    aliases:['adaptation coverage','position bar','mapping bar','source to target','progress map','sankey','alignment'],
    description:'Connect two bars to show which pages of a book became which minutes of an episode, and what was left out.',
    definition:'A coverage bar shows which part of one work corresponds to which part of another, and where there is no match.',
    overview:['One bar is the source and one is the result. Shared colours or ribbons join the matching parts. It answers “how much?” and “from where?” at the same time.','Because each bar has its own unit, pages above and minutes below, the ribbons also show pace. A wide ribbon that narrows means many pages in a short time.','The reference design marks unmatched stretches with hatching, so “nothing here” cannot be mistaken for missing data.'],overviewRefs:{2:[1]},
    when:['Adaptations, translations, abridgements, and remakes.','Showing which parts of a brief, syllabus, or law a document covers.','Comparing a plan with what was delivered.'],note:'If there is only one sequence, use a segmented timeline.',
    decisions:[['Label both units','Pages and minutes should never look like the same scale.'],['Reveal changes of order','Crossing ribbons make rearranged material visible. Colour alone hides it.'],['Separate “not used” from “not known”','Give them different fills, or say in words which one applies.'],['State the share','Put the percentage in a sentence above or below the bars.'],['Limit the colours','Three or four matched parts are comfortable. Beyond that, let people choose one part at a time.']],
    access:['Provide the matches as a table: time in one column, source in the other.','Label segments directly, so nobody has to match by colour.','Say what the hatching means in text.'],accessRefs:{0:[2],1:[3]},
    related:['segmented-timelines','appearances-grid','sparse-timeline'],sources:[wiki('Adaptation_Coverage','adaptation coverage'),S.complex,S.colour]});

  entry({slug:'script-swap',title:'Script swap',category:'Content & interaction',glyph:'translate',
    aliases:['romanisation','romanization','transliteration','language toggle','bilingual text','multilingual names','original script','translation switch'],
    description:'Switch a name between its original script and its romanisation without moving anything around it.',
    definition:'A script swap lets one cell or phrase alternate between two written forms, such as 東京 and Tōkyō, in the same place.',
    overview:['Readers want two things from a foreign name: to see it as it is really written, and to know roughly how to say it. A swap gives both in the width of one.','The reference design uses it in a table of names, where each row may hold Mongolian, Arabic, Chinese, and Cyrillic. Showing every romanisation at once would double the table.'],overviewRefs:{1:[1]},
    when:['Names and titles in several writing systems.','Narrow table columns.','Quotes shown in the original and in translation.'],note:'With enough room, show both. Hiding text always costs something.',
    decisions:[['Start with the original','It is the form people cannot guess. The romanisation is the help.'],['Show that it can change','A small icon or underline in each swappable cell prevents a hidden feature.'],['Hold the size still','Reserve room for the longer form so the row does not jump.'],['Offer one switch for all','Pressing thirty cells to compare thirty names is not reasonable.'],['Adjust each script’s size','Scripts at the same font size do not look equally large. Tune them by eye.']],
    access:['Mark each form with its language, so screen readers can pick the right pronunciation.','Work on press and keyboard, not only on hover.','Set the direction for right-to-left scripts such as Arabic.','Say what the button will show next, for example “Show romanisation for Tokyo”.'],accessRefs:{0:[2],1:[3]},
    related:['derivation-chain','tabs','progressive-disclosure'],sources:[wiki('Nomenclature','nomenclature'),S.language,S.hover]});

  entry({slug:'derivation-chain',title:'Derivation chain',category:'Data visualisation',glyph:'river',
    aliases:['etymology','word origin','word history','etymology tree','evolution diagram','river diagram','lineage of a word'],
    description:'Watch wind and eye flow together into “window”. A word’s history drawn as a river, with doubtful sources running thin.',
    definition:'A derivation chain shows how something came from earlier forms: which parts joined, what changed, and how sure we are.',
    overview:['Etymologies are often written as a row of abbreviations and arrows. Drawing them as streams makes two things visible that text hides: that several sources can meet, and that some are more likely than others.','The pictures follow the meaning. “Window” comes from Old Norse vindauga, wind plus eye. “Muscle” comes from Latin for little mouse. Once seen, both are hard to forget.','Some origins stay open. For “penguin”, Welsh pen gwyn is considered the likelier source and Latin pinguis less likely, so the chain shows both.'],overviewRefs:{1:[1,2],2:[3]},
    when:['Word histories in wikis, dictionaries, and language learning.','Design lineages: which earlier ideas led to this one.','Anything with several origins that merge.'],note:'A simple two-step origin fits in a sentence. The drawing earns its space when sources combine or compete.',
    decisions:[['Let width show confidence','A likely source runs wide and solid. A doubtful one runs thin and dashed.'],['Separate “and” from “or”','Two parts that combine are different from two theories that compete. Say which in words.'],['Picture the meaning, not the language','An eye explains vindauga. A flag would not.'],['Reveal one step at a time','Moving through time shows the change as an event instead of a finished diagram.'],['Keep the plain version close','The reference design uses boxes joined by “or”, “+”, and arrows. It is quicker to scan and good for reference.']],
    access:['Write the history out as an ordered list as well.','Describe doubt in words, such as “considered less likely”. Line width alone is easy to miss.','Mark foreign forms with their language where you can.','Treat the pictures as decoration if the meaning is already in the text.'],accessRefs:{0:[5],1:[6],2:[7]},
    related:['script-swap','provenance-chain','icon-recipe'],sources:[S.window,S.muscle,S.penguin,wiki('Etymology','etymology'),S.complex,S.colour,S.language]});

  entry({slug:'inline-spoiler',title:'Inline spoiler',category:'Content & interaction',glyph:'hide',
    aliases:['spoiler tag','spoiler bar','hidden text','redacted','reveal text','blur','click to reveal','content warning'],
    description:'Hide a few words inside a sentence until the reader asks for them, or let the page open them as the reader catches up.',
    definition:'An inline spoiler masks a word or phrase in running text. The sentence stays readable, and the hidden part opens when someone chooses to see it.',
    overview:['It is a small form of progressive disclosure, but the reason is different. Accordions hide detail to save space. A spoiler hides something that cannot be unseen.','Asking “how far have you read?” replaces many small decisions with one. Discord takes a related approach: people can choose to show spoilers always, or only when they click.'],overviewRefs:{1:[1]},
    when:['Plot details in wikis, reviews, and discussions.','Answers in quizzes and learning material.','Sensitive details that some readers would prefer to skip.'],note:'If most of a paragraph is hidden, use a warning above the whole section. A page of black bars is not readable.',
    decisions:[['Hide as little as possible','Mask the words that give it away, and let the rest of the sentence set the context.'],['Say what it protects','“Chapter 8” helps people decide. A plain bar asks them to gamble.'],['Watch the shape','A blurred or barred name still shows its length. For a guessable answer, use a label.'],['Let people hide it again','The same press should close it, for example before showing the page to a friend.'],['Check the back doors','Footnotes, link previews, image names, and search results can reveal what the bar hides.']],
    access:['Hide the text from screen readers too, until it is opened.','Use a real button, or the same keyboard behaviour, with a name such as “Hidden: spoiler for chapter 8”.','Do not reveal on hover. A passing pointer should not spoil the ending.'],accessRefs:{2:[2]},
    related:['progressive-disclosure','faded-text-preview','interactive-map'],sources:[S.discord,S.hover,wiki('Spoil','inline spoiler')]});

  entry({slug:'sparse-timeline',title:'Sparse date timeline',category:'Data visualisation',glyph:'points',
    aliases:['date line','sparse date line','timeline','chronology','event line','history timeline','age timeline','axis break'],
    description:'Place five dates across 151 years and choose what to do with the empty middle: keep it, cut it, or pretend it is not there.',
    definition:'A sparse date timeline places a few dated moments on a shared axis, so the distance between them can be seen.',
    overview:['Segmented timelines show how long things last. This one shows when things happened, and most of the line is empty. The emptiness is what a list of dates cannot show.','The reference design runs along the whole story and marks where one chapter sits. Repeating the same axis on every page lets readers compare chapters without effort.'],overviewRefs:{1:[1]},
    when:['Biographies, histories, and stories with few dated events.','Showing where one chapter, version, or project falls in a longer period.','Making a long pause or a sudden cluster visible.'],note:'With twenty events or more, use a scrolling or zoomable timeline, or a table.',
    decisions:[['Keep distances honest','If spacing follows time, eight years and seventy-eight years look different. If it does not, say so.'],['Write the gaps out','“57 years” under an empty stretch turns the silence into information.'],['Mark every break','Cutting out empty decades is fine when a visible slash shows where.'],['Label the ends','Without a start and an end, the position of a dot means little.'],['Solve crowding with order, not size','Alternate labels above and below, or show one at a time.'],['Reuse the same axis','A series of timelines should share one start and one end.']],
    access:['List the dates and events in order as text or buttons.','Add Earlier and Later controls. Points that sit close together are hard to press.','Mark the selected point with size or a ring as well as colour.'],accessRefs:{0:[2],1:[3],2:[4]},
    related:['segmented-timelines','coverage-bar','calendar-heatmap'],sources:[wiki('StoryTimeline','story timeline'),S.complex,S.target,S.colour]});

  for(const [from,to] of [['progressive-disclosure','inline-spoiler'],['segmented-timelines','sparse-timeline'],['calendar-heatmap','appearances-grid'],['citation-pills','inline-spoiler']])articles.find(a=>a.slug===from).related.push(to);
})();
