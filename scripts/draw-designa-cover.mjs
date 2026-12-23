/* Writes assets/readings/designa.svg from the drawing code in pattern-geometry-demos.js. Run with: node scripts/draw-designa-cover.mjs */
import {readFileSync,writeFileSync} from 'node:fs';import vm from 'node:vm';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const window={DesignpediaPatternDemos:{demos:{},sketches:{}}};
vm.runInNewContext(readFileSync(root+'pattern-geometry-demos.js','utf8'),{window});
const {knot,starField,house,goldenSquares,leaf,strands}=window.DesignpediaGeometryArt;
const cell=(col,row,fill,w,h,body,fit='meet',inset=16)=>`<g transform="translate(${20+col*190} ${20+row*190})"><rect width="180" height="180" fill="${fill}"/><svg x="${inset}" y="${inset}" width="${180-inset*2}" height="${180-inset*2}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid ${fit}">${body}</svg></g>`;
const k=knot(3,3,{'3,2':'|','3,4':'|','2,3':'-','4,3':'-'},22,strands,8);
const vine=`<g fill="none" stroke="#3f7d62" stroke-width="7" stroke-linecap="round"><path d="M20 190C20 110 60 60 110 60S180 100 160 134S100 150 104 116S130 96 134 110"/><path d="M40 112C20 90 24 56 48 40"/></g>${[[48,40,20],[30,140,-70],[70,72,-20],[150,74,50],[166,126,120]].map(([x,y,a])=>`<path d="M0 0C-14 -12 -12 -32 0 -44C12 -32 14 -12 0 0Z" fill="#b9520b" transform="translate(${x} ${y}) rotate(${a})"/>`).join('')}`;
const pair=`<g transform="translate(92 176) rotate(8) scale(1.9)">${leaf()}</g><g transform="translate(108 176) scale(-1 1) rotate(8) scale(1.9)">${leaf()}</g><path d="M100 10V190" stroke="#b9520b" stroke-width="2.5" stroke-dasharray="8 7"/>`;
const body=[cell(0,0,'#2f6f73',k.w,k.h,k.art),cell(1,0,'#fff0cf',210,210,starField('octagon',60,'filled',210,210),'slice',0),cell(0,1,'#fff8ec',200,200,vine),cell(1,1,'#dfe3fa',560,330,house('two',false),'meet',4),cell(0,2,'#fff8ec',200,200,pair),cell(1,2,'#fff',518,320.2,goldenSquares(7,true),'meet',12)].join('');
writeFileSync(root+'assets/readings/designa.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 410 600" width="820" height="1200"><rect width="410" height="600" fill="#232638"/>${body}</svg>\n`);
