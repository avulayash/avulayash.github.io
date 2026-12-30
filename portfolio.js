'use strict';
applyIcons();
const portrait=document.querySelector('.portrait');
function portraitMissing(){portrait.hidden=true;document.querySelector('.portrait-missing').hidden=false}
portrait.addEventListener('error',portraitMissing);if(portrait.complete&&!portrait.naturalWidth)portraitMissing();
const resume=document.getElementById('resume-link');
if(location.protocol !== 'file:') fetch(resume.href,{method:'HEAD'}).then(r=>{if(!r.ok)throw Error('unavailable')}).catch(()=>{resume.href='mailto:avulayash1@gmail.com?subject=Resume%20request';resume.removeAttribute('target');resume.innerHTML='Resume <span class="action-arrow" aria-hidden="true">↗</span>';resume.title='The PDF is not yet available in this preview'});
let active=0,expanded=false;
const list=document.getElementById('project-list'),preview=document.getElementById('project-preview'),expand=document.getElementById('expand-projects');
function renderProjects(focus=false){
list.innerHTML=projects.slice(0,expanded?projects.length:4).map((p,i)=>'<button class="project-tab" role="tab" id="tab-'+p.id+'" aria-selected="'+(active===i)+'" aria-controls="project-preview" tabindex="'+(active===i?0:-1)+'" data-index="'+i+'"><strong>'+p.title+' <span class="arrow">↗</span></strong><small>'+p.stack+'</small></button>').join('');
const p=projects[active];
preview.setAttribute('aria-labelledby','tab-'+p.id);
preview.innerHTML=pipeline(p)+'<div><p class="preview-summary">'+p.summary+'</p><div class="preview-metric">'+p.metric+'</div><p class="preview-label">'+p.metricLabel+'</p><div class="preview-actions"><a class="button primary" href="project.html?id='+p.id+'">View case study <span class="action-arrow" aria-hidden="true">↗</span></a><a class="icon-link" href="'+REPO+p.repo+'" aria-label="View '+p.title+' on GitHub">'+icon('github')+'</a></div></div>';
expand.innerHTML=expanded?'Show fewer <span class="action-arrow" aria-hidden="true">↑</span>':'All projects <span class="action-arrow" aria-hidden="true">↗</span>';expand.setAttribute('aria-expanded',String(expanded));
if(focus)list.querySelector('[aria-selected=true]').focus();
}
list.addEventListener('click',e=>{const tab=e.target.closest('[data-index]');if(tab){active=Number(tab.dataset.index);renderProjects(true)}});
list.addEventListener('keydown',e=>{const n=expanded?projects.length:4;if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();active=e.key==='Home'?0:e.key==='End'?n-1:(active+(e.key==='ArrowDown'?1:-1)+n)%n;renderProjects(true)}});
expand.addEventListener('click',()=>{expanded=!expanded;if(!expanded&&active>3)active=0;renderProjects()});
renderProjects();
const navLinks=[...document.querySelectorAll('.site-header nav a')];
const observer=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>{const match=a.hash==='#'+e.target.id;a.classList.toggle('active',match);if(match)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}})},{rootMargin:'-30% 0px -45% 0px'});
document.querySelectorAll('.page-section').forEach(s=>observer.observe(s));
