import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {openPage} from './browser.mjs';
const directory=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../dist/assets');
const captures=[
  {name:'scent-zamani-desktop.png',url:'https://www.scentzamani.com/'},
  {name:'random-picks-desktop.png',url:'https://www.randompicksng.com/'},
  {name:'tilawah-desktop.png',url:'http://127.0.0.1:4183/'}
];
const page=await openPage();
try{await page.viewport(1440,1080);for(const capture of captures){try{await page.navigate(capture.url);const state=await page.evaluate('({title:document.title,text:document.body.innerText.slice(0,300),images:[...document.images].filter(i=>i.complete&&i.naturalWidth>0).length})');if(/ERR_|cannot reach|can’t reach|Access Denied|Just a moment/i.test(state.title+' '+state.text))throw new Error(`Unusable page: ${state.title}`);await page.screenshot(path.join(directory,capture.name));console.log(JSON.stringify({capture:capture.name,source:capture.url,...state}));}catch(error){console.log(JSON.stringify({capture:capture.name,error:error.message}));process.exitCode=1;}}}finally{await page.close();}
