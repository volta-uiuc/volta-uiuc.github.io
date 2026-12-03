const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const targets=[...document.querySelectorAll('.page-intro,.editorial,.team-list article,.application-layout,.meeting')];
const links=[...document.querySelectorAll('nav a')];
const figure=document.querySelector('.hero figure');
const headings=[...document.querySelectorAll('.page-intro h1')];
let pending=false;
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
function paint(){pending=false;if(reduced.matches)return;const height=innerHeight;
if(figure){const top=document.querySelector('.hero').getBoundingClientRect().top;const movement=clamp(-top*.16,-12,90);figure.style.transform=`translateY(${movement}px) rotate(${2+movement*.025}deg)`;}
headings.forEach(el=>{const top=el.parentElement.getBoundingClientRect().top;const progress=clamp((height*.8-top)/(height*.65),0,1);el.style.transform=`translateX(${(1-progress)*-55}px)`;});
const total=document.documentElement.scrollHeight-height;document.documentElement.style.setProperty('--scroll-progress',String(total>0?scrollY/total:0));}
function schedule(){if(!pending&&!reduced.matches){pending=true;requestAnimationFrame(paint);}}
if('IntersectionObserver' in window){
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');}else if(entry.boundingClientRect.top>innerHeight){entry.target.classList.remove('revealed');}}),{threshold:.12});
if(!reduced.matches)targets.forEach((el)=>{el.classList.add('reveal');if(el.matches('.team-list article'))el.style.setProperty('--reveal-delay',`${[...el.parentElement.children].indexOf(el)%3*90}ms`);observer.observe(el);});
const sections=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}),{rootMargin:'-15% 0px -65% 0px',threshold:0});document.querySelectorAll('.scroll-section').forEach(el=>sections.observe(el));
}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
reduced.addEventListener('change',()=>{if(reduced.matches){targets.forEach(el=>el.classList.add('revealed'));headings.forEach(el=>el.style.transform='none');if(figure)figure.style.transform='none';}else schedule();});
schedule();
