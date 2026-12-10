/* Article content is independent of the renderer and interactive examples. */
window.Designpedia = (() => {
  const articles = [
    {
      slug: 'calendar-heatmap', title: 'Calendar heatmap', category: 'Data visualisation', kind: 'heatmap',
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
      related: ['tabs', 'progressive-disclosure'],
      sources: [
        ['GitHub Docs: viewing contributions on your profile', 'https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/viewing-contributions-on-your-profile'],
        ['W3C: understanding use of colour', 'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html']
      ]
    },
    {
      slug: 'tabs', title: 'Tabs', category: 'Navigation', kind: 'tabs',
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
      slug: 'progressive-disclosure', title: 'Progressive disclosure', category: 'Content & interaction', kind: 'disclosure',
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
  const variants = [
    { id: 'squares', label: 'Squares', description: 'The classic contribution grid. Equal-size squares use colour intensity to encode the number of sessions.' },
    { id: 'dots', label: 'Dots', description: 'Equal-size circular marks leave more breathing room. Colour intensity still carries the value.' },
    { id: 'rounded', label: 'Rounded', description: 'Rounded squares soften the grid while preserving most of the filled area of each cell.' },
    { id: 'completion', label: 'Completion', description: 'A two-state calendar: any activity counts as completed. It deliberately hides differences in intensity.' },
    { id: 'size', label: 'Dot size', description: 'A related calendar dot plot: larger dots mean more sessions. Quantity is encoded by size rather than colour intensity.' },
    { id: 'months', label: 'Month blocks', description: 'Separate month calendars emphasise familiar date positions and month boundaries.' }
  ];
  function createDays() {
    return Array.from({ length: 90 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10), value: ((i * 17 + Math.floor(i / 6) * 11) % 13 < 4 ? 0 : 1 + i * 7 % 4) }));
  }
  return { articles, variants, createDays };
})();
