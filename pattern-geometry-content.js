/* Pattern, perspective, and proportion, drawn from the compendium Designa and checked against other sources. Demos live in pattern-geometry-demos.js. */
(() => {
  const {articles}=window.Designpedia;
  const page='https://readings.com.au/product/9781907155154/designa-technical-secrets-of-the-traditional-visual-arts--adam-tetlowdaud-suttonlisa-delong--2014--9781907155154';
  const book=(part,pages)=>[part+' in Designa (2014), pp. '+pages,page];
  const S={
    groups:['David E. Joyce, Clark University: The 17 plane symmetry groups','https://nku.edu/~longa/classes/mat115/days/www2.clarku.edu/~djoyce/wallpaper/seventeen.html'],
    kaplan:['Craig S. Kaplan (2005): Islamic star patterns from polygons in contact','https://cs.uwaterloo.ca/~csk/publications/Papers/kaplan_2005.pdf'],
    knots:['Gwen Fisher & Blake Mellor: On the topology of Celtic knot designs','https://www.mi.sanu.ac.rs/vismath/fisher'],
    axo:['University of British Columbia: axonometric visual glossary','https://blogs.ubc.ca/axonometric/visualglossary/'],
    depth:['CUNY: Sensation and Perception, monocular depth cues','https://pressbooks.cuny.edu/sensationandperception/chapter/oculomotor-and-monocular-depth-cues/'],
    figure:['Interaction Design Foundation: figure/ground and other Gestalt principles','https://ixdf.org/literature/article/the-laws-of-figure-ground-praegnanz-closure-and-common-fate-gestalt-principles-3'],
    thirds:['Amirshahi and others (2014): Evaluating the rule of thirds in photographs and paintings, Art & Perception','https://uniklinikum-jena.de/anatomie1_media/Inhalte/AmirshahiARTP2014-font-1.pdf'],
    golden:['Chris Budd, Plus Magazine (2020): Myths of maths, the golden ratio','https://plus.maths.org/content/myths-maths-golden-ratio'],
    seeds:['Prusinkiewicz & Lindenmayer: The Algorithmic Beauty of Plants, chapter 4','https://www.algorithmicbotany.org/papers/abop/abop-ch4.pdf'],
    contrast:['W3C: understanding non-text contrast','https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html'],
    images:['W3C: understanding non-text content','https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html']
  };
  const reading={slug:'reading-designa',title:'Designa: Technical Secrets of the Traditional Visual Arts',author:'Adam Tetlow, Daud Sutton, Lisa DeLong, Phoebe McNaughton, David Wade & Scott Olsen',format:'Book',url:page,why:'The book this entry draws on. Nearly every page of explanation faces a page of drawings.'};
  const entry=({overview,overviewRefs,when,note,decisions,access,accessRefs,...rest})=>articles.push({kind:'pattern',category:'Pattern & geometry',collection:'Methods & techniques',entryType:'Technique',checked:'23 December 2026',readings:[reading],...rest,sections:[
    {id:'overview',title:'At a glance',paragraphs:overview,paragraphRefs:overviewRefs||{}},
    {id:'when-to-use',title:'When it helps',bullets:when,note},
    {id:'decisions',title:'How to use it',items:decisions},
    {id:'accessibility',title:'Accessibility',bullets:access,bulletRefs:accessRefs||{}}
  ]});

  entry({slug:'symmetry-types',title:'Kinds of symmetry',entryType:'Principle',glyph:'reflection',
    aliases:['symmetry','reflection','mirror','rotation','translation','glide reflection','dilation','radial','dihedral','asymmetry','david wade'],
    description:'Take one lopsided leaf and move, turn, mirror, glide, or grow it. Each rule gives the same shape a different character.',
    definition:'Symmetry is a rule for repeating a shape so that the whole looks the same after you move, turn, or mirror it.',
    overview:['Four moves build every flat repeating pattern: sliding, turning, mirroring, and the glide, which mirrors a shape and slides it along. Growing or shrinking from a centre is a fifth kind of symmetry, seen in shells and spirals.','The moves have different characters. A mirrored shape has a clear axis and sits still. A turned shape has a centre but no left or right, so it seems to spin.'],overviewRefs:{0:[1,2]},
    when:['Building a logo, badge, or icon from one small part.','Working out why a composition feels stiff or restless.','Describing a pattern precisely enough for someone else to continue it.'],note:'Perfect symmetry is easy to read and easy to ignore. Many lasting designs break it in one place, on purpose.',
    decisions:[['Start with a lopsided shape','A circle hides what the rule is doing. A leaf with one berry shows it.'],['Pick the rule by its character','Mirror for calm, turn for movement, slide for rhythm, glide for a walking pace.'],['Combine two at most','Mirroring and turning together make rosettes. Add more rules only when you can still name them.'],['Break it once','Change one leaf, one colour, or one direction where you want people to look.']],
    access:['Describe what the pattern shows, not only that it is symmetrical.','Do not use a mirrored icon to mean the opposite action without a label. Left and right are easily mixed up.'],accessRefs:{0:[3]},
    related:['repeat-patterns','star-patterns','spirals'],sources:[book('David Wade: Symmetry','238–243 and 386'),S.groups,S.images]});

  entry({slug:'repeat-patterns',title:'Repeat patterns',glyph:'grid',
    aliases:['tile','tiling','textile','wallpaper','surface pattern','half drop','brick repeat','block repeat','turnover','seamless pattern','william morris','lisa delong'],
    description:'One tile, five ways to lay it. See how a half drop or a mirrored turnover hides the box that a pattern is printed from.',
    definition:'A repeat pattern covers a surface with one tile. How the tiles are laid decides whether people see the design or the grid.',
    overview:['Printing likes rectangles, so most patterns are made from a rectangular tile. Laid in plain rows, the tile’s edges soon show up as a grid. Shifting every second row or column breaks that grid without any new drawing.','The other trick is to let the drawing cross the edge of the tile. The box is still there for the printer, but leaves and stems pass over it.'],overviewRefs:{0:[1],1:[1]},
    when:['Backgrounds, packaging, fabric, wrapping paper, and game textures.','Making a small file cover a large surface.','Giving a brand a texture as well as a logo.'],note:'Mathematicians count exactly seventeen kinds of flat repeating pattern. You do not need the list, but it is a good source of layouts to try.',
    decisions:[['Lay it out large','Look at four by four tiles at least. Problems appear between tiles and not inside one.'],['Try the half drop first','It hides vertical rows and still prints from a rectangle.'],['Cross the edge','Let at least one element run over each side of the tile.'],['Use a turnover for width','Mirroring a tile doubles the pattern’s width. Change small details at the axis so it does not look folded.'],['Squint','Blur your eyes and look for stripes, holes, and dark clumps.']],
    access:['Keep repeating patterns away from the area behind text, or lower their contrast a lot.','Fine, high-contrast stripes can be uncomfortable to look at. Test the pattern at full size.','A decorative background should have an empty text alternative.'],accessRefs:{2:[3]},
    related:['symmetry-types','stripe-free-scatter','star-patterns'],sources:[book('Lisa DeLong: Curves','148–149'),S.groups,S.images]});

  entry({slug:'stripe-free-scatter',title:'Scatter without stripes',glyph:'shapes',
    aliases:['scatter','random','even distribution','spot repeat','sateen','latin square','motif placement','ditsy','pattern grid','negative space'],
    description:'A 19th-century trick for a scatter that looks natural when it repeats: one motif in every row and every column.',
    definition:'To scatter motifs evenly, divide the tile into a grid and give each row and each column exactly one motif.',
    overview:['Motifs placed by eye often look fine in one tile and turn into stripes once the tile repeats. Two leaves in the same column are enough to draw a line down a whole wall.','The remedy in Designa is a six-by-six grid with only one filled square in each row and column. Our demo adds one more check: neighbouring rows should not step sideways by a single square, because that makes a diagonal.'],overviewRefs:{1:[1]},
    when:['Small floral, confetti, or icon backgrounds.','Placing trees, stones, or stars in a repeating game tile.','Spreading one accent colour evenly through a pattern.'],note:'True randomness makes clumps. This method looks random because it avoids them.',
    decisions:[['Choose a grid','Six by six is a comfortable start. A larger grid takes longer to recognise.'],['Fill one square per row and column','Then look for diagonal runs and break them.'],['Turn the motifs','Different angles hide the grid without moving anything.'],['Fill the gaps last','Add small leaves or dots with a second set of the same kind.']],
    access:['Treat a scatter as decoration and keep it out of the reading order.','Keep enough quiet space around any text placed on top.'],
    related:['repeat-patterns','symmetry-types','figure-and-ground'],sources:[book('Lisa DeLong: Curves','142 and 150')]});

  entry({slug:'star-patterns',title:'Star patterns from a grid',glyph:'grid',
    aliases:['islamic geometric pattern','girih','khatam','zellige','zillij','rosette','polygons in contact','hankin','tessellation','tiling','daud sutton'],
    description:'Hide a grid of simple shapes, draw lines from the middle of every edge, and stars appear. One slider changes the whole family.',
    definition:'Many Islamic star patterns can be built on a hidden grid: lines leave the middle of each edge at the same angle and meet to form stars.',
    overview:['The finished pattern looks intricate, but its rule is short. Start with a tiling of hexagons, squares, or larger shapes. At the middle of every edge, cross two lines at a chosen angle and run them until they meet their neighbours. Then remove the tiling.','The angle is the interesting part. The crossing points stay fixed while the stars grow or shrink between them, so a single number gives a calm pattern, a sharp one, and everything in between.'],overviewRefs:{0:[1,2],1:[1,2]},
    when:['Screens, tiles, laser-cut panels, borders, and backgrounds.','Teaching how a simple rule can give a rich result.','Making a family of related patterns that clearly belong together.'],note:'These patterns belong to living craft and religious traditions. Say where the approach comes from, and be careful about using sacred or calligraphic designs as decoration.',
    decisions:[['Choose the hidden grid','Hexagons give six-pointed stars. Octagons with squares give eight-pointed ones.'],['Set one angle','Keep it the same everywhere, or change it slowly across the surface.'],['Decide what is drawn','Lines only, filled stars, or woven bands. Each gives another weight.'],['Crop at star centres','Designa notes that framed panels usually have a key star at each corner, which suggests that the pattern carries on.']],
    access:['Check contrast between star and background if the pattern carries meaning.','Slow any animated change of angle, and let people stop it.'],accessRefs:{0:[3]},
    related:['symmetry-types','repeat-patterns','knotwork'],sources:[book('Daud Sutton: Islamic Design','62–67 and 76–79'),S.kaplan,S.contrast]});

  entry({slug:'knotwork',title:'Knotwork from a grid',glyph:'chain',
    aliases:['celtic knot','interlace','plait','braid','weave','break lines','endless knot','adam tetlow'],
    description:'Click a crossing in a plain plait to break it, and watch one long line turn into loops, rings, and knots.',
    definition:'Celtic-style knotwork starts as a plain plait on a grid. Removing chosen crossings, called breaks, turns it into a knot.',
    overview:['Complicated knots are variations on one plait. Where you place a break, the two strands turn away from each other instead of crossing. A few breaks, repeated symmetrically, are enough to make a new design.','The strands always go over, then under, then over. That one habit is what makes flat lines look woven.'],overviewRefs:{0:[1,2]},
    when:['Borders, dividers, corners, and frames.','Marks that should suggest connection or continuity.','Practising how local changes affect a whole system.'],
    decisions:[['Draw the plait first','Pick a grid size and let every strand cross.'],['Break in symmetrical pairs','Mirror or turn each break, so that the knot stays balanced.'],['Count the strands','Follow one line with your finger. Does it visit everything, or does it close early?'],['Leave air','The gaps need to be about as wide as the bands, or the weave turns into a dark patch.']],
    access:['Describe a knot by its purpose, such as “section divider”, or hide it if it is only decoration.','Give strands an outline as well as a colour. Colour alone does not show which one is on top.'],accessRefs:{0:[3]},
    related:['star-patterns','symmetry-types','repeat-patterns'],sources:[book('Adam Tetlow: Celtic Pattern','40–45'),S.knots,S.images]});

  entry({slug:'spirals',title:'Spirals & seed heads',entryType:'Principle',glyph:'iteration',
    aliases:['spiral','archimedean','logarithmic spiral','fermat spiral','phyllotaxis','golden angle','fibonacci','sunflower','radial layout','seeds'],
    description:'Three spirals with three jobs, and the angle that lets a sunflower pack its seeds without gaps.',
    definition:'A spiral turns around a centre while moving away from it. How quickly it moves away decides what the spiral is good for.',
    overview:['An even spiral keeps the same distance between its turns, like a coiled rope. A growing spiral widens by the same proportion with every turn, so it looks the same when you zoom in. A seed-head spiral gives every step the same area.','Seed heads place each new seed about 137.5 degrees round from the last one. Move the slider by a fraction of a degree and the even packing breaks into arms.'],overviewRefs:{0:[1,2],1:[3,4]},
    when:['Placing many equal dots, avatars, or markers in a round area.','Showing a long timeline in a compact space.','Drawing shells, horns, scrolls, and vines that look as if they grew.'],note:'A spiral timeline is attractive but slow to compare. Use a straight one when people need to read values.',
    decisions:[['Match the spiral to the job','Even for a path, growing for something alive, seed head for filling a disc.'],['Place seeds by formula','Turn 137.5 degrees each time and set the distance to the square root of the seed’s number.'],['Keep the centre calm','The middle gets crowded first. Leave it open or start a few steps out.']],
    access:['Give a spiral chart a table or a list with the same data.','Keep items in a logical order in the page, from the centre outwards.'],
    related:['symmetry-types','golden-section','segmented-timelines'],sources:[book('David Wade: Symmetry','264'),book('Scott Olsen: The Golden Section','320'),book('Scott Olsen: The Golden Section','308–311'),S.seeds]});

  entry({slug:'golden-section',title:'Golden section, fact & myth',entryType:'Principle',glyph:'mapping',
    aliases:['golden ratio','phi','divine proportion','1.618','fibonacci','golden rectangle','golden spiral','proportion','ratio','scott olsen'],
    description:'Find the cut yourself, see what is special about it, and check the famous claims before you quote them.',
    definition:'The golden section cuts a line so that the whole is to the longer part as the longer part is to the shorter, a ratio of about 1.618.',
    overview:['The mathematics is real and elegant. Take a square away from a golden rectangle and a smaller golden rectangle is left, over and over. The ratio also turns up in the spirals of many plants.','The history is shakier. Designa repeats popular claims about the Parthenon and the human body. Mathematicians who have checked them find little or no evidence. It is one good proportion among many, and not a secret formula for beauty.'],overviewRefs:{0:[1,3],1:[2,3]},
    when:['Choosing a clear but unequal split, such as main column and sidebar.','Building a set of sizes that all share one ratio.','Checking a confident claim in a design article or a pitch.'],note:'About 5:8 or 3:5 looks nearly the same and is easier to build with.',
    decisions:[['Use it as a starting point','Set the split, then adjust it until the content fits.'],['Repeat the ratio','One golden rectangle is hard to notice. A ratio used throughout a layout gives it a family likeness.'],['Do not draw it on afterwards','A spiral can be laid over almost any picture. That shows how flexible spirals are, and proves nothing about the picture.'],['Say “I chose it”','“The proportion felt right here” is more honest than “the golden ratio makes it beautiful”.']],
    access:['Let text size and line length decide column widths before any ratio does.','Allow the split to change on narrow screens and when text is enlarged.'],
    related:['composition-guides','spirals','layout-types'],sources:[book('Scott Olsen: The Golden Section','298–305'),book('Scott Olsen: The Golden Section','298 and 316'),S.golden]});

  entry({slug:'projection-types',title:'Ways to draw a solid object',category:'Drawing & depth',glyph:'projection',
    aliases:['projection','isometric','axonometric','oblique','orthographic','plan','elevation','one-point perspective','two-point perspective','three-point perspective','vanishing point','technical drawing','phoebe mcnaughton'],
    description:'One small house in nine projections, from a plain front view to three vanishing points, with what each one keeps true.',
    definition:'A projection is the rule that turns a solid object into a flat drawing. Each rule keeps some measurements true and gives up others.',
    overview:['There are two families. In parallel projections, such as plans and isometric drawings, things stay the same size however far away they are. In perspective, parallel edges run towards vanishing points and distant things shrink.','Neither is more correct. Parallel drawings are good for measuring and for scenes with no fixed viewer. Perspective puts the viewer in a particular place.'],overviewRefs:{0:[1],1:[1]},
    when:['Choosing a style for product illustrations, maps, and explanations.','Setting the camera for a game or a 3D scene.','Reading or briefing technical drawings.'],note:'The names are used loosely. Designa files isometric under oblique drawing, while the UBC glossary separates them and notes that “axonometric” means different things to different people. Show a sketch when you brief someone.',
    decisions:[['Ask what must stay true','Heights and widths: front view. All three directions: isometric. Floor plan: axonometric.'],['Ask where the viewer stands','Nowhere in particular suggests a parallel projection. A person on the street suggests perspective.'],['Keep one projection per set','Mixed angles in an icon family look like mistakes.'],['Keep perspective angles modest','Wide angles stretch objects at the edges. Designa gives about 60 degrees as the usual limit.']],
    access:['Label parts directly. Do not count on people knowing the projection.','Give a text description of the object, and not only the type of drawing.'],accessRefs:{1:[3]},
    related:['depth-cues','composition-guides','rapid-prototyping'],sources:[book('Phoebe McNaughton: Perspective','178–187'),S.axo,S.images]});

  entry({slug:'depth-cues',title:'Depth on a flat surface',category:'Drawing & depth',glyph:'layers',
    aliases:['depth','overlap','occlusion','shadow','shading','atmospheric perspective','aerial perspective','blur','elevation','layers','z-index','parallax'],
    description:'Switch eight depth cues on one at a time and watch three identical paper trees become a landscape.',
    definition:'Depth cues are the signs that tell us what is near and what is far, even when everything is on one flat page or screen.',
    overview:['Pictures have several ways to suggest distance: things overlap, shrink, sit higher up, cast shadows, turn hazy, or lose focus. Lines that should be parallel run together. Each cue works alone, and they are more convincing when they agree.','Interfaces borrow the same signs. A dialog overlaps the page, casts a shadow, and dims or blurs what is behind it.'],overviewRefs:{0:[1,2]},
    when:['Illustrations, game backgrounds, and layered scenes.','Showing which panel or card is on top.','Finding out why a picture looks flat, or why something seems to float.'],note:'Overlap is usually the cheapest and clearest cue. Try it before you add shadows.',
    decisions:[['Decide the order first','Name what is near, middle, and far before you choose any effect.'],['Use two or three cues that agree','A small, pale tree in front of a large, dark one sends mixed messages.'],['Give light one direction','Shadows that fall in different directions break the scene.'],['Fade towards the background','Haze lowers contrast and shifts colour towards the air behind it. It does not simply turn things grey.']],
    access:['Do not let shadow alone mark a control or an active panel. Many people will not see it.','Keep contrast high for anything that must be read, even if it is “far away”.','Offer a still version if the depth depends on movement.'],accessRefs:{0:[3],1:[3]},
    related:['projection-types','figure-and-ground','composition-guides'],sources:[book('Phoebe McNaughton: Perspective','194 and 200–203'),S.depth,S.contrast]});

  entry({slug:'figure-and-ground',title:'Figure & ground',category:'Drawing & depth',entryType:'Principle',glyph:'panel',
    aliases:['negative space','white space','rubin vase','reversible figure','gestalt','background','foreground','counterform','logo'],
    description:'Is it a vase or two faces? Tip the balance with detail and contrast, and learn to design the empty part too.',
    definition:'We see a shape as the figure and the rest as its background. When both sides are equally strong, the picture flips between them.',
    overview:['A shared edge can belong to only one side at a time. When neither side wins, we see one reading and then the other, but hardly ever both at once.','Designers use this in two directions. Usually the figure should win at once, as with text on a page. Sometimes the empty space is given a shape of its own, as in many clever logos.'],overviewRefs:{0:[1],1:[2]},
    when:['Logos and symbols that hide a second image.','Checking that buttons, text, and dialogs stand out from what is behind them.','Judging the gaps in a layout or a pattern.'],note:'A hidden second image is a bonus. The mark has to work for people who never notice it.',
    decisions:[['Look at the gap','Trace the empty shape alone. If it is awkward, the design is too.'],['Tip the balance with detail','An eye, a highlight, or a texture pulls its side forward.'],['Use size and contrast','They are the simplest ways to make one thing the figure.'],['Test it small','A second image is often the first thing to disappear at icon size.']],
    access:['Text and controls should never be ambiguous. Keep their contrast well above the background.','Describe both images in the text alternative if both carry meaning.'],accessRefs:{0:[3],1:[4]},
    related:['depth-cues','iconic-abstraction','stripe-free-scatter'],sources:[book('Phoebe McNaughton: Perspective','206'),S.figure,S.contrast,S.images]});

  entry({slug:'composition-guides',title:'Composition guides',category:'Layout',glyph:'layout',
    aliases:['rule of thirds','rabatment','golden grid','occult centres','dynamic symmetry','focal point','cropping','photography','composition','painting grid'],
    description:'Lay thirds, a rabatment square, or the golden cut over one seascape, change the format, and see where the boat could go.',
    definition:'Composition guides are simple lines drawn inside a frame that suggest where to place a horizon, an edge, or a focal point.',
    overview:['Thirds are the best known. Rabatment is older and less familiar: fold the short side of a rectangle onto the long side, and the square you get gives you a strong line. Diagonals and their perpendiculars give a third set of points.','Treat them as prompts. In a study of photographs, following the rule of thirds had only a weak link with how highly people rated a picture. What the guides do well is make you try something other than the middle.'],overviewRefs:{0:[1],1:[2]},
    when:['Cropping a hero image for several formats.','Blocking out a poster, a game scene, or a storyboard frame.','Getting unstuck when everything sits in the centre.'],
    decisions:[['Pick the subject first','A guide cannot tell you what the picture is about.'],['Try two guides','If both agree on a spot, start there. If not, compare the crops.'],['Check every format','Guides move when the frame changes. A focal point that works in 3:2 may be lost in 16:9.'],['Leave room for text','Place the subject on one line and keep the opposite side quiet.'],['Then hide the lines','Judge the picture without them.']],
    access:['Do not place text over the busiest part of an image.','When a crop removes something important, say it in the text alternative or choose another crop.'],accessRefs:{1:[3]},
    related:['layout-types','golden-section','projection-types'],sources:[book('Appendix: Painting grids','402'),S.thirds,S.images]});

  articles.push({slug:reading.slug,title:reading.title,author:reading.author,format:'Book',edition:'2014, a compendium of six Wooden Books titles edited by John Martineau. Page numbers follow this edition.',originalUrl:page,collection:'Readings',entryType:'Book',kind:'reading',glyph:'book',category:'Reading library',
    description:'Six small books in one about how pattern, curves, perspective, symmetry, and proportion are actually drawn.',
    definition:'Designa gathers practical geometry from Celtic, Islamic, European, and other traditions. It is strongest as a book of constructions to try with a pencil.',
    aliases:['Wooden Books','John Martineau','Adam Tetlow','Daud Sutton','Lisa DeLong','Phoebe McNaughton','David Wade','Scott Olsen','geometry','ornament'],related:['star-patterns','knotwork','projection-types','repeat-patterns','golden-section'],
    sources:[['Designa: Technical Secrets of the Traditional Visual Arts, bookseller’s page',page],S.golden,S.kaplan],checked:'23 December 2026',
    visual:{src:'assets/readings/designa.svg',alt:'Six square drawings: a woven knot, a star pattern, a scrolling vine, a box in perspective, a mirrored leaf, and a golden rectangle.',caption:'Designpedia illustration, not the book’s cover.',url:page,original:true},
    sections:[
      {id:'overview',title:'About this reading',paragraphs:['The book joins six titles by six authors. Most topics get two pages: a short explanation on one side and a page of drawings on the other. An appendix adds reference sheets on weaving, lettering, tilings, and painting grids.','It suits people who learn by drawing. The constructions often need no more than a compass and a ruler, and most of them work just as well in a vector program or in code.'],paragraphRefs:{0:[1]}},
      {id:'chapters',title:'Part by part',items:[
        ['1. Celtic pattern, Adam Tetlow','Spirals, keys, and knots, and how each is built up. See Knotwork from a grid.'],
        ['2. Islamic design, Daud Sutton','From one circle to star patterns, calligraphy, and tiled domes. See Star patterns from a grid.'],
        ['3. Curves, Lisa DeLong','Leaves, vines, and flowers as ornament, and how printers hide a repeat. See Repeat patterns and Scatter without stripes.'],
        ['4. Perspective and other optical illusions, Phoebe McNaughton','Projections, light, depth, and pictures that trick the eye. See Ways to draw a solid object, Depth on a flat surface, and Figure & ground.'],
        ['5. Symmetry, David Wade','Symmetry in nature, science, and art. See Kinds of symmetry and Spirals & seed heads.'],
        ['6. The golden section, Scott Olsen','The ratio, its mathematics, and many claims about where it appears. See Golden section, fact & myth.'],
        ['Appendices','Reference sheets. See Composition guides for the painting grids.']]},
      {id:'read-with',title:'Questions to read with',bullets:['Is this a construction you can test with a ruler, or a claim about history or nature that needs a source?','Which tradition does a pattern come from, and what does it mean to the people who use it?','What would the rule look like as three lines of code, or as a component with one setting?','Where has the maker broken the symmetry, and why there?']},
      {id:'care',title:'Read with some care',paragraphs:['You can test the drawing methods yourself with a pencil. Some of the surrounding text mixes in mystical ideas and states them as fact, including auras that some people are said to see (p. 224). The golden section part repeats claims about the Parthenon and the human body that mathematicians have questioned.'],paragraphRefs:{0:[2]}},
      {id:'scope',title:'Scope of this guide',paragraphs:['We read the main text of all six parts and the appendix pages that these entries use, from a scanned copy. A few scanned pages could not be read, and the remaining appendices were not studied. The explanations are in our own words and every demonstration is an original drawing.']}
    ]});
})();
