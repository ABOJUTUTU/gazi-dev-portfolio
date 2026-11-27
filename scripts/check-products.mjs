import {openPage} from './browser.mjs';
const page=await openPage();
try {
 await page.viewport(1440,1080);
 for (const [name,url] of process.argv.includes('--capture') ? [['projectflo','https://projectflow-gd.vercel.app/'],['financeos','https://financeos-gd.vercel.app/']] : []) {
  await page.navigate(url);
  const title=await page.evaluate('document.title');
  if (/error|denied|login.*vercel/i.test(title)) throw Error(title);
  await page.screenshot(new URL(`../dist/assets/${name}-desktop.png`,import.meta.url).pathname.replace(/^\/([A-Za-z]:)/,'$1'));
  console.log(name,title);
 }
 await page.navigate('http://127.0.0.1:4182/');
 await page.evaluate("Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()}))");
 for (const width of [1440,390]) {
  await page.viewport(width,1000,width===390);
  const state=await page.evaluate(`({width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,cards:document.querySelectorAll('[data-collection]').length,downloads:[...document.querySelectorAll('.download-options a')].map(a=>a.href),brokenImages:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)})`);
  console.log(JSON.stringify(state));
  if(state.overflow||state.cards!==7||state.brokenImages.length||state.downloads.length!==2)throw Error('Portfolio layout or downloads failed');
  await page.screenshot(new URL(`../.qa/products-${width}.png`,import.meta.url).pathname.replace(/^\/([A-Za-z]:)/,'$1'),true);
 }
 await page.evaluate("document.querySelector('[data-project=projectflo]').click()");
 if(!await page.evaluate("document.querySelector('#project-dialog').open && document.querySelector('#case-title').textContent==='ProjectFlo'"))throw Error('Project story failed');
 if(page.errors.length)throw Error(page.errors.join('\n'));
}finally{await page.close();}
