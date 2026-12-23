/* Articles for the four reference collections. The lists themselves are in collections-data.js. */
(() => {
  const {articles}=window.Designpedia;
  const entry=({overview,use,limits,...rest})=>articles.push({kind:'directory',category:'Inspiration & references',collection:'Resources',entryType:'Resource',checked:'22 December 2026',...rest,sections:[
    {id:'overview',title:'At a glance',paragraphs:overview},{id:'how-to-use',title:'How to use this list',items:use},{id:'limits',title:'What to keep in mind',bullets:limits}
  ]});
  entry({slug:'design-inspiration',title:'Design worth studying',glyph:'inspiration',list:'inspiration',
    aliases:['inspiration','good design','examples','showcase','histography','interactive','scrollytelling','websites'],
    description:'Websites worth taking apart, each with one thing to look for and links to the patterns it demonstrates.',
    definition:'A growing collection of good design, with a note on what each example does well.',
    overview:['A saved link rarely explains why it was saved. Each example here has one observation about how it works.','“Owner’s pick” marks work chosen by the owner of this site. “Suggested” marks proposals that are waiting for a yes or no.'],
    use:[['Name the thing you admire','“It is beautiful” is hard to reuse. “The dots rearrange instead of the page reloading” is a decision you can try.'],['Follow it to the pattern','Where an example demonstrates an entry in this library, the two link to each other.'],['Borrow the reasoning','Take the principle into your own subject and material, and credit the people you learned from.']],
    limits:['Admired does not mean tested. These notes are observations, not usability findings.','Scroll-driven sites can disorient people or hide content, especially on phones. Test before you borrow the technique.','Previews are short recordings made on 22 December 2026 and belong to the makers named below them. The live site may have changed since.'],
    related:['segmented-timelines','progressive-disclosure','moodboards','design-awards'],
    sources:[['Smashing Magazine: interview with Matan Stauber about Histography','https://www.smashingmagazine.com/2016/09/interview-with-matan-stauber/'],['Nielsen Norman Group: Scrolljacking 101','https://www.nngroup.com/articles/scrolljacking-101/']]});
  entry({slug:'design-awards',title:'Design awards',glyph:'award',list:'awards',
    aliases:['awards','competition','prize','red dot','if design award','d&ad','new blood','doga','visuelt','webby','awwwards','student award','core77','idea'],
    description:'Who runs each award, whether students can enter, and what it costs, including the ones that may have stopped.',
    definition:'A directory of design competitions, useful for entering work and for finding archives of recognised work.',
    overview:['Awards serve two purposes here: places to send work, and archives to learn from.','They differ most in who pays. Some are free for students. Others charge to enter and again if you win.'],
    use:[['Start with who can enter','The student filter shows awards whose own pages mention a student or newcomer route.'],['Add up the whole cost','Look for jury fees and compulsory winner packages as well as the entry fee.'],['Read past winners first','They show what the jury values better than the category names do.']],
    limits:['An award shows that a jury liked the work. It is not evidence that the design works for the people using it.','Fees and deadlines change every round. Confirm them on the award’s own site.','“Not stated” means the pages checked did not say. It does not mean students are excluded.'],
    related:['design-inspiration','design-schools'],
    sources:[['iF Design: frequently asked questions','https://ifdesign.com/en/faqs'],['Red Dot: dates and fees, Brands & Communication Design','https://www.red-dot.org/bcd/dates-fees'],['IxDA: a final message from the board','https://ixda.org/a-final-message-from-the-board/']]});
  entry({slug:'design-schools',title:'Design schools & courses',glyph:'school',list:'schools',
    aliases:['schools','education','university','bachelor','master','degree','study design','aho','khio','ntnu','umeå','rca','risd','bezalel','online course'],
    description:'Design programmes in Norway, the Nordics, and further away, with their subjects and levels.',
    definition:'A starting list of places to study design, with a link to each school’s own programme page.',
    overview:['The list begins in Norway and moves outwards. It is a selection, not a ranking.','Student and graduation projects are also a good source of inspiration. Histography was one.'],
    use:[['Compare subjects, not names','“Interaction design” can sit in an art academy, an architecture school, or an engineering faculty, and the teaching will differ.'],['Check the teaching language','It can change between the bachelor’s and the master’s at the same school.'],['Look at graduation shows','They show what students actually make.']],
    limits:['Tuition, entry requirements, and deadlines are not compared here. They depend on where you come from and change each year.','Programmes open and close. Check that a programme is still admitting students.'],
    related:['design-awards','design-inspiration'],
    sources:[['Study in Norway: Master in Design at AHO','https://studyinnorway.no/study-opportunities/master-design'],['NTNU: studies at the Department of Design','https://www.ntnu.edu/design/studies'],['Royal Danish Academy: programmes','https://royaldanishacademy.com/en/node/320']]});
  entry({slug:'assets-and-mockups',title:'Assets & mockups',glyph:'assets',list:'assets',
    aliases:['assets','mockups','mockup','stock photos','illustrations','fonts','typefaces','textures','3d models','ui kit','psd','device frame','public domain','cc0','free resources'],
    description:'Places to find mockups, photographs, museum images, illustrations, typefaces, and 3D assets, with the licence in one line.',
    definition:'A shelf of sources for ready-made design material, with what each licence allows.',
    overview:['Free to download and free to use are different things. Each source has a one-line summary of what it allows.','For icons, see the separate icon library.'],
    use:[['Check the licence before you design with it','Replacing an image late in a project is slow work.'],['Keep a record','Note the source, creator, licence, and date for each asset you use.'],['Use mockups to test context','A label on a bottle or a screen in a hand reveals problems with size and contrast that a flat artboard hides.']],
    limits:['These are plain-language summaries, not legal advice. Read the current licence before you publish.','A photo licence may not cover the people, artworks, or brands in the picture.','A polished mockup can make an untested idea look finished. Say what is real when you present it.'],
    related:['icon-library','moodboards','rapid-prototyping'],
    sources:[['Unsplash: licence','https://unsplash.com/license'],['Mockup World: frequently asked questions','https://mockupworld.co/faq/'],['Smithsonian Open Access: frequently asked questions','https://www.si.edu/openaccess/faq']]});
})();
