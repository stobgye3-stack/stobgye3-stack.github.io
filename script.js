(()=>{'use strict';
const p=window.SONAM_PROFILE;if(!p){console.error('Missing profile.js');return;}
const $=id=>document.getElementById(id);const el=(tag,cls,txt)=>{let x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x;};
const appendText=(parent,tag,cls,t)=>parent.append(el(tag,cls,t));
const external=(txt,url)=>{let a=el('a','',txt);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;};
$('intro').textContent=p.intro;$('bio').textContent=p.bio;
$('email-top').href='mailto:'+p.email;$('contact-email').href='mailto:'+p.email;$('linkedin-top').href=p.linkedin;$('contact-linkedin').href=p.linkedin;$('linkedin-top').target='_blank';$('contact-linkedin').target='_blank';$('cv-top').href=p.cv;$('cv-download').href=p.cv;
for(let x of p.researchAreas)$('interest-tags').append(el('span','',x));
for(let [i,pub] of p.publications.entries()){
  let article=el('article','publication');let art=el('div','pub-art');art.append(el('span','pub-art-top',i===0?'Health & development':'Labour & inequality'),el('span','pub-art-bottom',i===0?'Health economics':'Applied economics'));
  let info=el('div','pub-info');let h=el('h3');h.append(pub.doi?external(pub.title,pub.doi):el('span','',pub.title));info.append(h,el('p','pub-authors',pub.authors));let journal=el('p','pub-journal');journal.append(el('em','',pub.journal),document.createTextNode(pub.details?', '+pub.details:''));info.append(journal);
  let meta=el('div','pub-meta');meta.append(el('span','pub-tag',pub.year+' · Peer-reviewed article'));if(pub.doi)meta.append(external('Read article ↗',pub.doi));info.append(meta);article.append(art,info);$('publication-list').append(article);
}
for(let status of ['Revise and resubmit','Under peer review','Submitted']){let papers=p.manuscripts.filter(x=>x.status===status);if(!papers.length)continue;let group=el('div','manuscript-group');group.append(el('h3','',status));for(let m of papers){let item=el('article','manuscript-item'),left=el('div');left.append(el('strong','',m.title),el('p','',m.authors));item.append(left,el('span','target',m.journal));group.append(item)}$('manuscript-groups').append(group)}
for(let a of p.appointments){let row=el('article','appointment'),body=el('div');body.append(el('h3','',a.institution),el('p','role',a.role),el('p','',a.description));if(a.courses)body.append(el('p','', 'Subjects: '+a.courses));if(a.rating)body.append(el('p','',a.rating));row.append(body,el('span','date',a.dates));$('teaching-list').append(row)}
const timeline=(id,arr,fields)=>{for(let a of arr){let item=el('article','timeline-entry');item.append(el('time','',a[fields[0]]));let body=el('div');body.append(el('h3','',a[fields[1]]),el('p','',a[fields[2]]));if(fields[3]&&a[fields[3]])body.append(el('p','',a[fields[3]]));item.append(body);$(id).append(item)}};
timeline('education-list',p.education,['year','degree','institution','note']);timeline('experience-list',p.policyRoles,['dates','role','organisation','description']);timeline('awards-list',p.recognition,['year','title','org']);
for(let r of p.reports){let item=el('article','report'),body=el('div');body.append(el('strong','',r.title),el('p','',r.authors+' · Royal Research and Advisory Council, Bhutan'));item.append(el('span','report-year',r.year),body);$('reports-list').append(item)}
$('year').textContent=new Date().getFullYear();let menu=$('menu-button'),nav=$('site-nav');menu.addEventListener('click',()=>{let expanded=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(expanded))});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
})();