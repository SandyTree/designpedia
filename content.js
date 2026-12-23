/* Article content is independent of the renderer and interactive examples. */
window.Designpedia = (() => {
  const articles = [
    {
      slug: 'calendar-heatmap', title: 'Calendar heatmap', category: 'Data visualisation', kind: 'heatmap', glyph:'calendar',
      description: 'See activity over time, one day at a time. Explore the difference between dots, squares, and month-by-month layouts.',
      aliases: ['habit tracker', 'contribution graph', 'activity grid', 'streak calendar'],
      definition: 'A calendar heatmap turns a history of daily activity into a grid. Each mark represents a date; its intensity shows how much happened that day.',
      sections: [
        { id: 'overview', title: 'At a glance', paragraphs: ['A long list tells you what happened on each date. A calendar heatmap helps you notice repetition, gaps, and weekday rhythms across many dates.', 'The familiar contribution-style layout places weekdays in rows and successive weeks in columns. Separate month blocks use the shape of a conventional calendar instead.'] },
        { id: 'when-to-use', title: 'When it helps', bullets: ['Tracking habits, study sessions, exercise, or contributions when the day is a meaningful unit.', 'Spotting periods of activity and inactivity without reading every value.', 'Comparing repeated activity over weeks or months on a consistent scale.'], note: 'For precise comparisons or a continuous trend, consider a bar or line chart. A heatmap shows patterns, but cannot explain why they occurred.' },
        { id: 'decisions', title: 'Design decisions', items: [
          ['Define the measure', 'Make it clear whether a darker day means more minutes, more sessions, a higher score, or simply completion. These are different questions.'],
          ['Keep the scale consistent', 'Use the same thresholds when comparing periods or habits. If each view rescales independently, similar colours may represent different amounts.'],
          ['Separate zero from unknown', 'Missing data, future dates, and days with no activity are different states. Do not silently turn an unknown value into zero.'],
          ['Respect the calendar', 'Label the period, first weekday, and month boundaries. Specify the time zone used to group activity into days.'],
          ['Treat streaks as a separate summary', 'A streak count can supplement the calendar. It does not describe frequency, intensity, or the importance of a missed day.']
        ] },
        { id: 'accessibility', title: 'Accessibility', bullets: ['Offer exact dates and values in an accessible data view. Colour should not be the only way to retrieve the information.', 'If cells are interactive, give them accessible names, visible focus, and keyboard navigation. Do not depend on hover alone.', 'Preserve legibility on small screens. A shorter period, scrollable overview, or separate month blocks can be clearer than tiny marks.'] }
      ],
      related: ['streaks', 'segmented-timelines', 'tabs', 'progressive-disclosure'],
      sources: [
        ['GitHub Docs: viewing contributions on your profile', 'https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/viewing-contributions-on-your-profile'],
        ['W3C: understanding use of colour', 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html']
      ]
    },
    {
      slug: 'tabs', title: 'Tabs', category: 'Navigation', kind: 'tabs', glyph:'panel',
      description: 'Switch between related views without leaving the page. Compare automatic and manual keyboard activation.',
      aliases: ['tabbed interface', 'tab panels', 'view switcher'],
      definition: 'Tabs organise related content into labelled panels, with one panel visible at a time. The labels stay available so people can switch views in place.',
      sections: [
        { id: 'overview', title: 'At a glance', paragraphs: ['Tabs work when a small set of views belong together and people do not need to see all of them at once. The selected label should clearly identify the panel currently displayed.', 'The example switches between three ways to describe a single reading activity. Its keyboard behaviour follows the W3C tabs pattern.'] },
        { id: 'when-to-use', title: 'When it helps', bullets: ['Switching between related views of the same subject.', 'Keeping a compact interface when the content is mutually exclusive.', 'Giving a predictable location to a small, stable set of panels.'], note: 'Avoid tabs when people must compare the panels simultaneously, when labels are ambiguous, or when too many tabs make important content hard to discover.' },
        { id: 'decisions', title: 'Design decisions', items: [
          ['Make selection visible', 'Use more than a colour change: an underline or other shape cue helps identify the selected view.'],
          ['Choose activation deliberately', 'Automatic activation follows arrow-key focus and works well for instant panels. Manual activation waits for Enter or Space and can suit slower content.'],
          ['Keep state while switching', 'Preserve useful input when someone changes panels. Returning to a tab should not unexpectedly discard their work.']
        ] },
        { id: 'accessibility', title: 'Accessibility', bullets: ['Use linked tablist, tab, and tabpanel semantics, with aria-selected reflecting the active tab.', 'Use arrow keys to move between tabs and Home/End to reach the first/last. Keep only one tab in the normal Tab sequence.', 'Make each panel’s name and relationship to its tab available to assistive technology.'] }
      ],
      related: ['calendar-heatmap', 'progressive-disclosure'],
      sources: [['W3C ARIA Authoring Practices: tabs pattern', 'https://www.w3.org/WAI/ARIA/apg/patterns/tabs/']]
    },
    {
      slug: 'progressive-disclosure', title: 'Progressive disclosure', category: 'Content & interaction', kind: 'disclosure', glyph:'disclosure',
      description: 'Keep the essentials visible and reveal detail when it becomes useful. Try independent and exclusive accordions.',
      aliases: ['accordion', 'expandable content', 'details', 'disclosure'],
      definition: 'Progressive disclosure reveals additional information or controls when someone needs them, keeping the initial view focused on the essentials.',
      sections: [
        { id: 'overview', title: 'At a glance', paragraphs: ['An interface can offer depth without presenting every detail at once. A short label or summary gives people a reason to open more information.', 'Accordions and expandable sections are common implementations. A sequence of steps can also disclose complexity gradually; the pattern is broader than a single component.'] },
        { id: 'when-to-use', title: 'When it helps', bullets: ['Offering optional explanations alongside a clear primary task.', 'Grouping reference information under meaningful labels.', 'Making advanced settings available without overwhelming the initial view.'], note: 'Keep essential information visible. Costs, consequences, requirements, or errors should not be hidden just to make a page look simpler.' },
        { id: 'decisions', title: 'Design decisions', items: [
          ['Write useful summaries', 'A heading should explain what is inside. Generic labels such as “More” offer little reason to expand.'],
          ['Allow comparison when it matters', 'Independent sections can stay open together. Exclusive accordions save space but make cross-section comparisons harder.'],
          ['Preserve context', 'Opening or closing content should not unexpectedly move focus or reset the reader’s position.']
        ] },
        { id: 'accessibility', title: 'Accessibility', bullets: ['Use native details/summary for straightforward disclosure, or follow the ARIA accordion pattern for a custom implementation.', 'Keep the control operable by keyboard and make its expanded state available to assistive technology.', 'Use visible labels and adequate targets, rather than making a tiny chevron the only control.'] }
      ],
      related: ['tabs', 'calendar-heatmap'],
      sources: [['W3C ARIA Authoring Practices: accordion pattern', 'https://www.w3.org/WAI/ARIA/apg/patterns/accordion/'], ['MDN: the details element', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details']]
    }
  ];
  articles.push({
    slug:'streaks', title:'Streaks', category:'Feedback & motivation', kind:'streaks', glyph:'streak',
    description:'Make consecutive activity visible. Try breaking and rebuilding a run, and compare the current streak with the longest.',
    aliases:['habit streak','daily streak','consecutive days','gamification'],
    definition:'A streak counts consecutive periods in which someone meets a defined goal. It summarises continuity; a calendar heatmap shows the broader history.',
    sections:[
      {id:'overview',title:'At a glance',paragraphs:['A daily streak asks whether the goal was met on each consecutive date. Completing more sessions on one day does not add extra days to the streak.','Duolingo is a familiar example: its streak counts consecutive days with a completed lesson. Its streak-freeze feature can protect a run after a missed day, so the displayed streak follows a product rule rather than simply counting uninterrupted activity.']},
      {id:'when-to-use',title:'When it helps',bullets:['Giving feedback when regular participation is relevant to a person’s goal.','Summarising a run alongside a calendar or an activity history.','Recognising consistency without making someone inspect every day.'],note:'Continuity is only one measure. A missed day does not erase earlier work, and a long streak does not establish quality or progress.'},
      {id:'decisions',title:'Design decisions',items:[['Define what qualifies','State the action, threshold, period, and time zone. Daily, weekly, and scheduled-day streaks follow different rules.'],['Distinguish current from longest','The current streak ends at the reference period. The longest streak is the largest qualifying run in the recorded history. Neither is the total number of active days.'],['Explain exceptions','If rest days, grace periods, repairs, or freezes protect a streak, explain how they affect the count. The examples here use a strict daily rule with no exceptions.'],['Keep the framing supportive','Use streaks as feedback toward a meaningful goal. Avoid treating a break as loss of all progress or pressuring someone to participate when rest is appropriate.']]},
      {id:'accessibility',title:'Accessibility',bullets:['Label counts with their units and reference date, rather than using an unexplained flame icon alone.','Show active and inactive days with text or shape cues in addition to colour.','Keep state changes available to screen readers and every action operable with a keyboard.']}
    ],
    related:['calendar-heatmap','progressive-disclosure'],
    sources:[['Duolingo: improving the streak','https://blog.duolingo.com/improving-the-streak/'],['Duolingo: protecting streaks during site issues','https://blog.duolingo.com/protecting-streaks-from-site-issues/'],['W3C: understanding use of colour','https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html']]
  });
  articles.push({
    slug:'segmented-timelines', title:'Segmented timelines', category:'Data visualisation', kind:'timeline', glyph:'timeline',
    description:'Break a sequence into meaningful phases. Compare proportional duration bars, equal stages, milestone tracks, and bracketed subsegments.',
    aliases:['segmented timeline','duration bar','annotated stacked bar','curriculum timeline','phase diagram','milestone track'],
    definition:'A segmented timeline divides an ordered sequence into labelled phases. Segment length can represent duration, while subdivisions and annotations explain what happens within each phase.',
    sections:[
      {id:'overview',title:'At a glance',paragraphs:['Segmented timeline is a descriptive name for a family of interfaces, rather than a single standard component. A course outline, workshop plan, or project journey can all use a sequence of segments to explain the whole and its parts.','When lengths encode quantities, the display also functions as an annotated stacked bar: each segment contributes to a shared total. A segmented duration bar does not automatically imply calendar dates, and equal-sized stages communicate order rather than relative duration.']},
      {id:'when-to-use',title:'When it helps',bullets:['Explaining a small set of ordered phases, such as course modules or project stages.','Showing how a total duration is divided across activities.','Connecting major phases to smaller topics, requirements, or milestones.'],note:'Use a date-based timeline or Gantt chart when actual start dates, overlaps, dependencies, or delays matter. A simple segmented bar cannot show all those relationships.'},
      {id:'decisions',title:'Design decisions',items:[['Choose what length means','Proportional segments answer “how much time?”. Equal segments emphasise order and make short phases easier to label. State the choice clearly; equal widths must not masquerade as equal durations.'],['Separate sequence from progress','A stage may appear next in the sequence without being in progress. If completion is shown, label the states explicitly and specify whether progress counts stages, hours, or another measure.'],['Use a readable level of detail','A plain bar communicates the overall structure. Labels explain the phases, while brackets connect them to subactivities. Too many annotations can make the overview harder to scan.'],['Keep small segments honest','Do not enlarge a short segment without explaining that the scale changed. Prefer external labels, a detail panel, or a scrollable diagram when a segment is too narrow.'],['Preserve a shared total','If subdivisions have quantitative widths, they should sum to their parent. Keep units and measurement assumptions consistent across the sequence.']]},
      {id:'accessibility',title:'Accessibility',bullets:['Provide a text description and a data table containing the sequence, durations, and subdivisions. The diagram should not be the only way to retrieve the information.','Use text or symbols alongside colour for selection and completion. Keep annotations visible without requiring hover.','Make selectable phases keyboard-operable, name them with their position and duration, and preserve focus when settings change.']}
    ],
    related:['calendar-heatmap','progressive-disclosure','tabs'],
    sources:[['Google Charts: stacked bar charts','https://developers.google.com/chart/interactive/docs/gallery/barchart'],['W3C WAI: text alternatives for complex charts','https://www.w3.org/WAI/tutorials/images/complex/'],['W3C: understanding use of colour','https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html']]
  });
  articles.push({
    slug:'citation-pills',title:'Citation pills & reference lists',category:'Content & interaction',kind:'citations',glyph:'citation',
    description:'Connect claims to evidence with numbered links. Compare pills, superscripts and reference layouts, and try pills that preview their source.',
    aliases:['citations','footnotes','endnotes','references','source pills','bibliography','source attribution','source preview','hover card','typed citations','source needed'],
    definition:'A citation pill is a compact numbered link placed beside a claim. It connects the passage to a matching reference entry, where readers can identify and open the original source.',
    sections:[
      {id:'overview',title:'At a glance',paragraphs:['The small marker, the reference entry, and the reference list form a connected pattern. The marker answers “what supports this?”, the entry identifies the source, and a return link brings the reader back to the passage.','The reference design uses numbered pills, separate external source links, compact access dates, and a softly tinted reference container. These are design choices rather than a universal citation standard. Superscripts and bracketed numbers offer alternative presentations of the same relationship.','A pill can also say what it points to. On a wiki that cites a book, a film, and interviews, “Ch. 6” and “E3” tell readers more than 1 and 2, and a small preview lets them check the source without losing their place.'],paragraphRefs:{1:[1],2:[5,6]}},
      {id:'when-to-use',title:'When it helps',bullets:['Connecting research findings, comparisons, or factual claims to supporting evidence.','Reusing one source across multiple passages without repeating its full title each time.','Keeping dense boards and articles readable while making provenance available.'],note:'For a short passage with one source, a descriptive inline link may be enough. A source number alone does not establish that a claim is supported; check the source and the scope of the citation.'},
      {id:'decisions',title:'Design decisions',items:[['Cite at the point of use','Place a marker immediately after the claim it supports. A heading-level marker needs an unambiguous scope; cite separate claims separately when they rely on different evidence.'],['Separate the two destinations','The citation goes to the reference entry. The source title or external-link icon opens the original document. Preserve stable source identities when rearranging entries.'],['Keep a route back','A source may have several incoming citations. Return to the passage the reader actually came from, rather than always returning to the first occurrence.'],['Choose a reading order','A compact list can fill down each column before moving to the next. Keep visual, document, and keyboard orders aligned, and collapse columns on small screens.'],['Handle long titles','Ellipsis can keep a row compact, but retain the full accessible link name. Keep date and external-link controls separate from the truncated title.'],['Be precise about dates','An access date records when the source was checked; it is separate from publication or effective dates. An attempted check and an unchecked source need distinct, explicit states. The reference’s DD.MM.YY format is one option, not a requirement.'],['Name the kind of source','When sources differ in kind, use a short type label such as “Ch. 6” or “E3”, with an icon or colour as support. Keep numbers when every source is similar.'],['Preview, then link','Show the title, the exact place, and one line of context. The preview helps people decide whether to go further; it does not replace the reference.'],['Make a missing source visible','A “Source needed” pill is more honest than an unmarked claim, and gives contributors something to fix.']]},
      {id:'accessibility',title:'Accessibility',bullets:['Give every citation a meaningful accessible name including its number and destination. A bare number needs sufficient context to explain the link purpose.','Use real links, visible keyboard focus, and a logical reading order. Move focus to the reference when following a citation, and return focus to its originating marker. Digital publishing ARIA defines noteref and backlink roles for these relationships.','Keep small markers usable with adequate target sizes or spacing. WCAG’s minimum target-size criterion has an inline-link exception; larger or better-spaced targets can still help.','Do not rely on a hover tooltip to reveal essential information. Preserve full source titles for assistive technology and provide a clear external destination.','Open previews on press as well as hover, let the pointer move onto them, and close them with Escape.'],bulletRefs:{0:[3],1:[2],2:[4],4:[7]}}
    ],
    related:['progressive-disclosure','tabs'],
    sources:[['Reference design: citing sources & references (Figma)','https://www.figma.com/design/qo1z7wrZE4pP7kvkBxQNKB/Portfolio-website?node-id=360-16218'],['W3C: Digital Publishing WAI-ARIA Module 1.1','https://www.w3.org/TR/dpub-aria/'],['W3C: understanding link purpose in context','https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html'],['W3C: understanding minimum target size','https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html'],['Reference design: episode citations (Jaadugar wiki)','https://jaadugar.fandom.com/wiki/Template:Ep'],['Reference design: manga citations (Jaadugar wiki)','https://jaadugar.fandom.com/wiki/Template:M'],['W3C: understanding content on hover or focus','https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus']]
  });
  const timelineStages = [
    {id:'foundations',label:'Foundations',hours:10,glyph:'book',description:'Build a shared foundation before moving into practical work.',parts:[{id:'introduction',label:'Introduction',hours:3,required:true},{id:'core-concepts',label:'Core concepts',hours:3,required:true},{id:'discussion',label:'Discussion',hours:2,required:false},{id:'preparation',label:'Preparation',hours:2,required:true}]},
    {id:'practice',label:'Guided practice',hours:4,glyph:'activity',description:'Apply the concepts with guidance, then review the exercise.',parts:[{id:'workshop',label:'Workshop',hours:3,required:true},{id:'review',label:'Review',hours:1,required:false}]},
    {id:'reflection',label:'Reflection',hours:3,glyph:'reflection',description:'Connect the experience to individual observations and next steps.',parts:[{id:'observe',label:'Observe',hours:1,required:false},{id:'discuss',label:'Discuss',hours:1,required:true},{id:'next-steps',label:'Next steps',hours:1,required:false}]}
  ];
  articles.find(article=>article.slug==='segmented-timelines').sections.find(section=>section.id==='decisions').items.push(['Separate requirements from completion','Mandatory and optional are properties of an activity; complete and incomplete are its current state. In this example, a red asterisk identifies mandatory activities and hatching identifies optional ones. Each subactivity fills independently, and mandatory hours are counted separately from total hours. Always explain the chosen markers in a legend.']);
  function timelineProgress(completed) {
    const phases=timelineStages.map(stage=>{
      const parts=stage.parts.map(part=>({...part,key:stage.id+'/'+part.id,complete:completed.has(stage.id+'/'+part.id)}));
      return {id:stage.id,total:stage.hours,completed:parts.reduce((n,p)=>n+(p.complete?p.hours:0),0),mandatoryTotal:parts.reduce((n,p)=>n+(p.required?p.hours:0),0),mandatoryCompleted:parts.reduce((n,p)=>n+(p.required&&p.complete?p.hours:0),0)};
    });
    return {phases,total:phases.reduce((n,p)=>n+p.total,0),completed:phases.reduce((n,p)=>n+p.completed,0),mandatoryTotal:phases.reduce((n,p)=>n+p.mandatoryTotal,0),mandatoryCompleted:phases.reduce((n,p)=>n+p.mandatoryCompleted,0)};
  }
  /* Numbered references are attached to the particular claims they support. */
  const refs = {
    'calendar-heatmap':{overview:{paragraphRefs:{1:[1]}},accessibility:{bulletRefs:{0:[2]}}},
    tabs:{overview:{paragraphRefs:{1:[1]}},accessibility:{bulletRefs:{0:[1],1:[1]}}},
    'progressive-disclosure':{accessibility:{bulletRefs:{0:[1,2]}}},
    streaks:{overview:{paragraphRefs:{1:[1,2]}},accessibility:{bulletRefs:{1:[3]}}},
    'segmented-timelines':{overview:{paragraphRefs:{1:[1]}},accessibility:{bulletRefs:{0:[2],1:[3]}}}
  };
  articles.forEach(article=>article.sections.forEach(section=>Object.assign(section,refs[article.slug]?.[section.id]||{})));
  function summarizeStreaks(records) {
    let current=0,longest=0,previous=null,run=[];
    const runs=[];
    for(const record of records) {
      const consecutive=previous && new Date(record.date+'T00:00:00Z')-new Date(previous+'T00:00:00Z')===86400000;
      if(!consecutive || record.value===0){if(run.length)runs.push(run);run=[];current=0;}
      if(record.value>0){run.push(record.date);current++;longest=Math.max(longest,current);}
      previous=record.date;
    }
    if(run.length)runs.push(run);
    return {current,longest,runs};
  }
  const heatmapOptions = {
    shape: [['dots','Dots'],['squares','Squares'],['rounded','Rounded squares']],
    encoding: [['completion','Completion'],['heatmap','Heatmap'],['size','Sizes']],
    layout: [['months','Month blocks'],['year','Annual block'],['period','Period block']]
  };
  function createDays() {
    return Array.from({ length: 365 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10), value: ((i * 17 + Math.floor(i / 6) * 11) % 13 < 4 ? 0 : 1 + i * 7 % 4) }));
  }
  return { articles, heatmapOptions, createDays, summarizeStreaks, timelineStages, timelineProgress };
})();
