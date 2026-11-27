import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {openPage} from './browser.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const page=await openPage();
const results=[];
const check=(name,condition,details)=>{results.push({name,passed:Boolean(condition),details});if(!condition)throw new Error(`${name}: ${JSON.stringify(details)}`);};
try{
  await page.viewport(1440,1050);await page.navigate('http://127.0.0.1:4182/');
  await page.evaluate('(async()=>{const images=[...document.images];images.forEach(i=>i.loading="eager");await Promise.all(images.map(i=>i.decode().catch(()=>{})));})()');
  const desktop=await page.evaluate('({title:document.title,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,images:[...document.images].map(i=>({src:i.getAttribute("src"),loaded:i.complete&&i.naturalWidth>0})),font:[...document.fonts].map(f=>({family:f.family,status:f.status}))})');
  check('Desktop layout stays inside viewport',desktop.scrollWidth<=desktop.width,desktop);
  check('Every portfolio image loads',desktop.images.every(i=>i.loaded),desktop.images);
  check('Local Manrope font loads',desktop.font.some(f=>f.family==='Manrope'&&f.status==='loaded'),desktop.font);
  const hero=await page.evaluate('({height:document.querySelector(".hero-grid").getBoundingClientRect().height,image:document.querySelector(".hero-browser img").getBoundingClientRect().height})');
  check('Desktop hero and project preview have proportional heights',hero.height<900&&hero.image<550,hero);
  const collection=await page.evaluate(`([...document.querySelectorAll('.collection-card')].map(card=>({key:card.dataset.collection,website:card.querySelector('.project-website')?.href,chat:card.querySelector('.project-chat')?.href,label:card.querySelector('h3')?.textContent})))`);
  const expected={scent:'https://www.scentzamani.com/',random:'https://www.randompicksng.com/',holla:'https://holladealz-v2.vercel.app/',tilawah:'https://islam-sobhi-quran.vercel.app/'};
  check('All four website projects have the correct live website button',collection.length===4&&collection.every(card=>card.website===expected[card.key]),collection);
  check('Every collection chat uses Gazi Dev number and the relevant project',collection.every(card=>{const u=new URL(card.chat);return u.hostname==='wa.me'&&u.pathname==='/2349064243494'&&u.searchParams.get('text').includes(card.label);}),collection);
  check('Featured projects also have both direct actions',await page.evaluate(`([...document.querySelectorAll('.project-card,.app-project')].every(card=>card.querySelector('.project-website')&&card.querySelector('.project-chat')))`));
  const bubble=await page.evaluate(`(()=>{const a=document.querySelector('.whatsapp-bubble');const b=a.getBoundingClientRect();return {href:a.href,position:getComputedStyle(a).position,label:a.getAttribute('aria-label'),right:b.right,bottom:b.bottom,width:innerWidth,height:innerHeight};})()`);
  check('Floating WhatsApp button is accessible and stays in the viewport',bubble.position==='fixed'&&new URL(bubble.href).pathname==='/2349064243494'&&bubble.label.includes('WhatsApp')&&bubble.right<=bubble.width&&bubble.bottom<=bubble.height,bubble);
  await page.evaluate('document.querySelector("#all-projects").scrollIntoView({behavior:"instant"})');await page.screenshot(path.join(root,'.qa/desktop-projects.png'));
  await page.evaluate('scrollTo({top:0,behavior:"instant"})');
  await page.screenshot(path.join(root,'.qa/desktop.png'),true);
  for(const [key,title] of [['scent','Scent Zamani'],['random','Random Picks NG'],['tilawah','Tilawah']]){
    const state=await page.evaluate(`(()=>{document.querySelector('[data-project="${key}"]').click();return {open:document.querySelector('dialog').open,title:document.querySelector('#case-title').textContent,content:document.querySelector('#case-content').innerText}})()`);
    check(`${title} case study opens`,state.open&&state.title===title,state);
    check(`${title} case study has website and WhatsApp actions`,await page.evaluate(`(()=>{const a=document.querySelector('#case-content .project-website'),b=document.querySelector('#case-content .project-chat');return a?.href===${JSON.stringify(expected[key])}&&new URL(b.href).pathname==='/2349064243494';})()`));
    await page.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});await page.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
    check(`${title} closes with Escape`,await page.evaluate('!document.querySelector("dialog").open'));
  }
  await page.viewport(390,844,true);await page.navigate('http://127.0.0.1:4182/');
  const mobile=await page.evaluate('({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,menuVisible:getComputedStyle(document.querySelector(".menu-toggle")).display!=="none"})');
  check('Mobile layout stays inside viewport',mobile.scrollWidth<=mobile.width,mobile);
  check('Mobile navigation toggle is available',mobile.menuVisible,mobile);
  await page.evaluate('document.querySelector("#all-projects").scrollIntoView({behavior:"instant"})');await page.screenshot(path.join(root,'.qa/mobile-projects.png'));
  const mobileActions=await page.evaluate(`([...document.querySelectorAll('.collection-card .project-actions a')].map(a=>({width:a.getBoundingClientRect().width,height:a.getBoundingClientRect().height})))`);
  check('Mobile website and chat buttons have usable touch targets',mobileActions.every(a=>a.width>=44&&a.height>=44),mobileActions);
  await page.evaluate('scrollTo({top:0,behavior:"instant"})');
  await page.screenshot(path.join(root,'.qa/mobile.png'),true);
  const opened=await page.evaluate('(()=>{document.querySelector(".menu-toggle").click();return !document.querySelector("#mobile-menu").hidden&&document.querySelector(".menu-toggle").getAttribute("aria-expanded")==="true"})()');check('Mobile menu opens',opened);
  const closed=await page.evaluate('(()=>{document.querySelector("#mobile-menu a").click();return document.querySelector("#mobile-menu").hidden})()');check('Selecting a mobile menu item closes menu',closed);
  check('Empty enquiry is invalid',await page.evaluate('!document.querySelector("#brief-form").checkValidity()'));
  const draft=await page.evaluate(`(()=>{const original=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.href.startsWith('mailto:'))window.__qaMailto=this.href;else original.call(this);};const form=document.querySelector('#brief-form');form.elements.name.value='Portfolio review';form.elements.email.value='review@example.test';form.elements.brief.value='A responsive business website with service information and a clear enquiry route.';form.elements.budget.value='To discuss';form.elements.timeline.value='Next month';form.requestSubmit();return{mailto:window.__qaMailto,draft:document.querySelector('#draft-text').value,visible:!document.querySelector('#draft-fallback').hidden,status:document.querySelector('#form-status').textContent};})()`);
  check('Enquiry prepares correct email recipient without sending',draft.mailto?.startsWith('mailto:support@randompicksng.com?')&&draft.visible&&draft.draft.includes('Portfolio review'),draft);
  check('Enquiry status does not falsely claim delivery',!draft.status.includes('sent successfully')&&draft.status.includes('email app'),draft.status);
  const copy=await page.evaluate(`(async()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.__qaCopied=text}}});document.querySelector('.copy-draft').click();await new Promise(resolve=>setTimeout(resolve,50));return{copied:window.__qaCopied,status:document.querySelector('#form-status').textContent};})()`);
  check('Copy enquiry fallback works',copy.copied===draft.draft&&copy.status.includes('copied'),copy.status);
  await page.evaluate('document.querySelector("#contact").scrollIntoView({behavior:"instant"})');await page.screenshot(path.join(root,'.qa/mobile-contact.png'));
  for(const width of [320,768]){await page.viewport(width,900,width===320);await page.navigate('http://127.0.0.1:4182/');const size=await page.evaluate('({width:innerWidth,scrollWidth:document.documentElement.scrollWidth})');check(`Layout stays within ${width}px viewport`,size.scrollWidth<=size.width,size);}
  check('No browser JavaScript errors',page.errors.length===0,page.errors);
  fs.writeFileSync(path.join(root,'.qa/browser-report.json'),JSON.stringify({checks:results,errors:page.errors,no_outgoing_email_or_clipboard_mutation:true},null,2));
  console.log(JSON.stringify({passed:results.length,errors:page.errors,screenshots:['.qa/desktop.png','.qa/mobile.png','.qa/mobile-contact.png']},null,2));
}catch(error){fs.writeFileSync(path.join(root,'.qa/browser-report.json'),JSON.stringify({checks:results,error:error.message,errors:page.errors},null,2));console.error(error.message);process.exitCode=1;}finally{await page.close();}
