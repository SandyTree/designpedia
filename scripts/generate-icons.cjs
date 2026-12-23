/* Keep only the actual Hugeicons SVGs used by this buildless site. */
const fs = require('node:fs');
const path = require('node:path');
const icons = require('@hugeicons/core-free-icons');
const root = path.resolve(__dirname, '..');
const selected = {
  search: 'Search01Icon', library: 'LibraryIcon', bookmark: 'Bookmark02Icon',
  grid: 'GridViewIcon', layers: 'Layers01Icon', 'mouse-pointer-2': 'Cursor01Icon',
  'chevron-right': 'ArrowRight01Icon', 'chevron-down': 'ArrowDown01Icon',
  x: 'Cancel01Icon', plus: 'Add01Icon', check: 'Tick01Icon', book: 'Book01Icon', panel: 'Layout01Icon',
  calendar: 'Calendar03Icon', streak: 'Fire02Icon', disclosure: 'MenuCollapseIcon',
  cleanup:'CleaningBucketIcon', progress:'ConstructionIcon', recheck:'TimeQuarterPassIcon',
  timeline:'TimelineIcon', activity:'Activity01Icon', reflection:'Layers02Icon', asterisk:'Asterisk02Icon', citation:'LinkSquare02Icon', external:'ArrowUpRight01Icon', method:'Idea01Icon', journey:'Route01Icon', persona:'BookUserIcon', moodboard:'PaintBoardIcon', scenario:'WorkflowCircle01Icon', projection:'ChartLineData01Icon', prototype:'Layers02Icon', iteration:'RepeatIcon', comprehension:'BubbleChatQuestionIcon', hypothesis:'TestTube01Icon', assumption:'CircleQuestionMarkIcon', mapping:'GridViewIcon',
  recipe:'ChefHatIcon', fade:'TextAlignLeftIcon', timer:'Timer01Icon', group:'UserGroupIcon', crumbs:'ArrowRightDoubleIcon', layout:'DashboardSquare01Icon', comic:'BookOpen01Icon', film:'Film01Icon', balloon:'BubbleChatIcon', shapes:'Shapes01Icon', gamepad:'GameController01Icon', resource:'FolderLibraryIcon', umbrella:'UmbrellaIcon', droplet:'DropletIcon', plant:'Plant01Icon', pause:'PauseIcon', play:'PlayIcon',
  inspiration:'SparklesIcon', award:'Award01Icon', school:'Mortarboard01Icon', assets:'Package01Icon', cost:'Coins01Icon', place:'Location01Icon', warning:'Alert02Icon',
  tree:'HierarchySquare01Icon', chain:'Link04Icon', map:'MapsIcon', cells:'GridTableIcon', coverage:'Exchange01Icon', translate:'TranslateIcon', river:'GitMergeIcon', hide:'ViewOffIcon', points:'GitCommitIcon',
  brain:'Brain01Icon', ruler:'RulerIcon', theater:'MaskTheater01Icon', globe:'GlobeIcon', door:'Door01Icon', plane:'Airplane01Icon', triangle:'Triangle01Icon'
};
const attrName = name => name.replace(/[A-Z]/g, letter => '-'+letter.toLowerCase());
const escape = value => String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const output = Object.fromEntries(Object.entries(selected).map(([name, exported]) => {
  if (!icons[exported]) throw new Error('Missing Hugeicon: '+exported);
  const svg = icons[exported].map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).filter(([key])=>key!=='key').map(([key,value])=>`${attrName(key)}="${escape(value)}"`).join(' ')}></${tag}>`).join('');
  return [name,svg];
}));
fs.writeFileSync(path.join(root,'icons.js'), '// Hugeicons free Stroke Rounded, MIT. See THIRD_PARTY_NOTICES.md.\nwindow.DesignpediaIcons = '+JSON.stringify(output,null,2)+';\n');
const license=fs.readFileSync(path.join(root,'node_modules/@hugeicons/core-free-icons/LICENSE.md'),'utf8');
fs.writeFileSync(path.join(root,'THIRD_PARTY_NOTICES.md'),'# Hugeicons free Stroke Rounded\n\nSource: https://hugeicons.com · package @hugeicons/core-free-icons, version '+require('@hugeicons/core-free-icons/package.json').version+'\n\n'+license);
console.log('Generated '+Object.keys(output).length+' local Hugeicons.');
