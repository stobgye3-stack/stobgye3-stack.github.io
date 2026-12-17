/* Website rendering. Update academic content in profile.js, not here. */
(function () {
  'use strict';
  const p = window.SONAM_PROFILE;
  if (!p) { console.error('profile.js did not load.'); return; }
  const $ = id => document.getElementById(id);
  const el = (tag, cls, txt) => { const n=document.createElement(tag); if(cls)n.className=cls; if(txt!==undefined)n.textContent=txt; return n; };
  const append = (parent, ...nodes) => nodes.forEach(n=>parent.appendChild(n));
  $('hero-role').textContent = p.title;
  $('hero-intro').textContent = p.intro;
  $('bio').textContent = p.bio;
  $('hero-portrait').src = p.photo;
  $('hero-portrait').onerror = function(){ this.alt='Portrait unavailable — check the photo setting in profile.js'; this.style.opacity='0'; };
  for(const a of p.affiliations) $('affiliations').append(el('p','',a));
  for(const s of p.stats){const box=el('div','stat');append(box,el('strong','',s.value),el('span','',s.label));$('stats').append(box);}
  for(const a of p.researchAreas) $('interests').append(el('span','',a));
  for(const pub of p.publications){const box=el('article','publication');const h=el('h4','',pub.title);const au=el('p','pub-authors',pub.authors);const j=el('p','pub-journal');j.append(el('em','',pub.journal));j.append(document.createTextNode(pub.details?', '+pub.details:''));append(box,el('span','pub-year',pub.year),h,au,j);if(pub.doi){const link=el('a','text-link pub-link','View publication ↗');link.href=pub.doi;link.target='_blank';link.rel='noopener noreferrer';box.append(link);}$('publications').append(box);}
  const order=['Revise and resubmit','Under peer review','Submitted'];
  for(const status of order){const items=p.manuscripts.filter(m=>m.status===status);if(!items.length)continue;const group=el('div','manuscript-group');group.append(el('h4','',status));for(const m of items){const item=el('div','manuscript');const left=el('div');append(left,el('strong','',m.title),el('small','',m.authors));append(item,left,el('em','',m.journal));group.append(item);}$('manuscript-groups').append(group);}
  for(const r of p.reports){const d=el('div','report');append(d,el('strong','',r.year+' · '+r.title),el('span','', ' — '+r.authors));$('reports').append(d);}
  for(const t of p.teachingAreas) $('teaching-areas').append(el('li','',t));
  function timeline(target, items, make){for(const item of items){const row=el('article','timeline-entry');const details=el('div');make(details,item);append(row,details,el('time','',item.dates||item.year||''));$(target).append(row);}}
  timeline('appointments',p.appointments,(d,a)=>{append(d,el('h4','',a.institution),el('p','role',a.role),el('p','description',a.description));if(a.courses)d.append(el('p','description','Subjects: '+a.courses));if(a.rating)d.append(el('p','description',a.rating));});
  timeline('education',p.education,(d,a)=>{append(d,el('h4','',a.degree),el('p','role',a.institution));if(a.note)d.append(el('p','description',a.note));});
  timeline('policy-roles',p.policyRoles,(d,a)=>append(d,el('h4','',a.role),el('p','role',a.organisation),el('p','description',a.description)));
  for(const a of p.recognition){const box=el('article','recognition-item');append(box,el('span','year',a.year),el('h3','',a.title),el('p','',a.org));$('recognition-items').append(box);}
  $('email-link').href='mailto:'+p.email;$('linkedin-link').href=p.linkedin;
  $('cv-hero').href=p.cv;$('cv-bottom').href=p.cv;
  $('year').textContent=new Date().getFullYear();
  const menu=document.querySelector('.menu-toggle');const nav=$('site-nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
})();
