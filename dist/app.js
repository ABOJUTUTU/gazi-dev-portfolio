const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const closeMenu = () => { menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Open menu'); mobileMenu.hidden = true; };
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  mobileMenu.hidden = isOpen;
});
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
window.matchMedia('(min-width: 621px)').addEventListener('change', closeMenu);

const projects = {
projectflo: {"key":"projectflo","title":"ProjectFlo","category":"Team project management","href":"https://projectflow-gd.vercel.app/","image":"assets/projectflo-desktop.png","intro":"From the first task to the final milestone. A shared workspace for projects, people and progress.","details":["Kanban, list, timeline and calendar views","Task priorities, checklists, comments and dependencies","Workspace roles, invitations and project imports"],"alt":"ProjectFlo desktop website","focus":"From the first task to the final milestone. A shared workspace for projects, people and progress.","note":"Project planning and team collaboration. AI planning is not enabled.","linkLabel":"View website"},
financeos: {"key":"financeos","title":"Finance OS","category":"Business finance workspace","href":"https://financeos-gd.vercel.app/","image":"assets/financeos-desktop.png","intro":"A clearer view of business finances, with company dashboards, invoices, expenses, budgets and subscriptions in one workspace.","details":["Multiple companies and financial dashboards","Invoice and expense records, budgets and subscriptions","Manual reconciliation and CSV reports"],"alt":"Finance OS desktop website","focus":"A clearer view of business finances, with company dashboards, invoices, expenses, budgets and subscriptions in one workspace.","note":"Records use manual entry; bank connections and payment processing are not available.","linkLabel":"View website"},
  scent: {
    title: 'Scent Zamani', category: 'Business website · Fragrance & retail', image: 'assets/scent-zamani-desktop.png', alt: 'Scent Zamani fragrance website',
    intro: 'A fragrance brand website that gives its products a place to be discovered, with collection-led navigation and a direct route to getting in touch.',
    focus: 'Present the brand and make its fragrance collections easy to explore. The website combines a clear brand introduction, product categories and WhatsApp contact.',
    details: ['Fragrance categories and collection links', 'Brand-led homepage and product presentation', 'Responsive layout and clear contact options'],
    note: 'Project focus: brand presentation, collection navigation and a clear contact route.',
    href: 'https://www.scentzamani.com/', linkLabel: 'View website'
  },
  random: {
    title: 'Random Picks NG', category: 'Ecommerce interface · Product discovery', image: 'assets/random-picks-desktop.png', alt: 'Random Picks NG online store',
    intro: 'A storefront for a varied product catalogue, built around browsing, product information and a clear shopping interface.',
    focus: 'Give different products a consistent home while keeping the interface approachable on mobile and desktop. This project is an example of my ecommerce website work.',
    details: ['Product-led homepage and catalogue presentation', 'Category navigation and product-detail interfaces', 'Responsive shopping layouts'],
    note: 'Project focus: a consistent storefront across mobile and desktop.',
    href: 'https://www.randompicksng.com/', linkLabel: 'View website'
  },
  tilawah: {
    title: 'Tilawah', category: 'Self-directed product · Listening web app', image: 'assets/tilawah-desktop.png', alt: 'Tilawah Quran listening interface',
    intro: 'A focused recitation library with a listener-facing experience and a separate administration workflow for managing recordings.',
    focus: 'Bring discovery and listening into a single calm interface. The code includes Arabic and English search, favourites, playback controls, a queue and recitation downloads.',
    details: ['Search, local favourites and playback controls', 'Recitation queue and MP3 downloads', 'Separate admin studio with upload progress and cancellation'],
    note: 'Self-directed product build · JavaScript, responsive layouts and catalogue administration.',
    href: 'https://islam-sobhi-quran.vercel.app/', linkLabel: 'View website'
  },
  holla: {
    title: 'HollaDealz', category: 'Online store · Product browsing', image: 'assets/holladealz-desktop.png', alt: 'HollaDealz online storefront',
    intro: 'An everyday shopping website with a distinctive storefront, product discovery and a shopping-bag interface.',
    focus: 'Give an everyday store a clear identity and a simple path from exploring the shop to reviewing a bag. The refreshed homepage introduces the store and explains its order flow.',
    details: ['Brand-led homepage and collection sections', 'Product search and sorting interface', 'Shopping-bag and email-order interface'],
    note: 'Project focus: a refreshed storefront and approachable shopping interface.',
    href: 'https://holladealz-v2.vercel.app/', linkLabel: 'View website'
  }
};
const whatsappNumber = '2349064243494';
function whatsappUrl(project) {
  const message = project
    ? `Hi Abdullah, I saw ${project.title} on your Gazi Dev portfolio. I'd like to discuss a website project.`
    : "Hi Abdullah, I found your Gazi Dev portfolio. I'd like to discuss a project.";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
function chatLink(project) {
  const link = document.createElement('a');
  link.className = 'project-chat'; link.href = whatsappUrl(project); link.target = '_blank'; link.rel = 'noopener noreferrer';
  link.textContent = 'Chat me ↗'; link.setAttribute('aria-label', `Chat with Abdullah on WhatsApp about ${project.title}`);
  return link;
}
document.querySelectorAll('[data-whatsapp]').forEach(link => {
  const project = projects[link.dataset.whatsapp];
  link.href = whatsappUrl(project);
  if (project) link.setAttribute('aria-label', `Chat with Abdullah on WhatsApp about ${project.title}`);
});
document.querySelectorAll('.project-card, .app-project').forEach(card => {
  const key = card.querySelector('[data-project]')?.dataset.project;
  const project = projects[key]; if (!project) return;
  const actions = document.createElement('div'); actions.className = 'project-actions';
  const website = document.createElement('a'); website.className = 'project-website'; website.href = project.href; website.target = '_blank'; website.rel = 'noopener noreferrer'; website.textContent = 'View website ↗';
  actions.append(website, chatLink(project));
  (card.querySelector('.app-project-copy') ?? card).append(actions);
});
const dialog = document.querySelector('#project-dialog');
const caseContent = document.querySelector('#case-content');
let lastProjectTrigger;
function openProject(key, trigger) {
  const project = projects[key];
  if (!project) return;
  lastProjectTrigger = trigger;
  const image = document.createElement('img'); image.className = 'case-image'; image.src = project.image; image.alt = project.alt;
  const body = document.createElement('div'); body.className = 'case-body';
  const category = document.createElement('p'); category.className = 'eyebrow'; category.textContent = project.category;
  const title = document.createElement('h2'); title.id = 'case-title'; title.textContent = project.title;
  const intro = document.createElement('p'); intro.className = 'case-intro'; intro.textContent = project.intro;
  const details = document.createElement('div'); details.className = 'case-details';
  const focus = document.createElement('section'); const focusTitle = document.createElement('h3'); focusTitle.textContent = 'The focus'; const focusText = document.createElement('p'); focusText.textContent = project.focus; focus.append(focusTitle, focusText);
  const features = document.createElement('section'); const featuresTitle = document.createElement('h3'); featuresTitle.textContent = 'A closer look'; const list = document.createElement('ul'); project.details.forEach(text => { const item = document.createElement('li'); item.textContent = text; list.append(item); }); features.append(featuresTitle, list); details.append(focus, features);
  body.append(category, title, intro, details);
  const actions = document.createElement('div'); actions.className = 'project-actions case-actions';
  if (project.href) { const link = document.createElement('a'); link.className = 'project-website'; link.href = project.href; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = 'View website ↗'; actions.append(link); }
  actions.append(chatLink(project)); body.append(actions);
  const note = document.createElement('p'); note.className = 'case-note'; note.textContent = project.note; body.append(note);
  caseContent.replaceChildren(image, body);
  dialog.showModal(); dialog.scrollTop = 0; document.body.classList.add('dialog-open');
}
document.querySelectorAll('[data-project]').forEach(trigger => trigger.addEventListener('click', () => openProject(trigger.dataset.project, trigger)));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const bounds = dialog.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); lastProjectTrigger?.focus({preventScroll: true}); });

const form = document.querySelector('#brief-form');
const status = document.querySelector('#form-status');
const draftText = document.querySelector('#draft-text');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get('name')).trim(); const email = String(data.get('email')).trim(); const type = String(data.get('projectType')); const brief = String(data.get('brief')).trim();
  if (!name || !brief) { status.textContent = 'Please add your name and a little about the project.'; return; }
  const content = `Hello Abdullah,\n\nI’d like to discuss a ${type.toLowerCase()} project.\n\nName: ${name}\nEmail: ${email}\n\nProject brief:\n${brief}\n\nBudget: ${String(data.get('budget')).trim() || 'To discuss'}\nTimeline: ${String(data.get('timeline')).trim() || 'To discuss'}\n\nThanks,\n${name}`;
  draftText.value = content;
  document.querySelector('#draft-fallback').hidden = false;
  status.textContent = 'Your enquiry is ready. Send it from your email app, or copy the draft below.';
  const mailto = `mailto:support@randompicksng.com?subject=${encodeURIComponent(`Project enquiry: ${type} — ${name}`)}&body=${encodeURIComponent(content)}`;
  const link = document.createElement('a'); link.href = mailto; link.click();
});
document.querySelector('.copy-draft').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(draftText.value); status.textContent = 'Enquiry copied. You can paste it into an email to support@randompicksng.com.'; }
  catch { draftText.focus(); draftText.select(); status.textContent = 'Select and copy the enquiry, then email it to support@randompicksng.com.'; }
});
document.querySelector('#year').textContent = new Date().getFullYear();
