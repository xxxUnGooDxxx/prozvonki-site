(function(){function start(){let seq=document.querySelector('.story-sequence'),chapters=[...document.querySelectorAll('.story-chapter')],imgs=[...document.querySelectorAll('.stage-image')],bars=[...document.querySelectorAll('.stage-progress span')],caption=document.querySelector('.stage-caption');if(!seq||!chapters.length||!imgs.length)return;document.body.classList.add('story-ready');let last=-1,queued=false;function show(i){if(i===last||i<0)return;last=i;imgs.forEach((v,j)=>v.classList.toggle('is-active',j===i));bars.forEach((b,j)=>b.classList.toggle('active',j<=i));if(caption)caption.textContent=chapters[i].querySelector('.chapter-label').textContent}function update(){queued=false;const y=innerHeight*.47;let choice=0,best=Infinity;chapters.forEach((el,i)=>{let r=el.getBoundingClientRect(),dist=r.top<=y&&r.bottom>=y?0:Math.min(Math.abs(r.top-y),Math.abs(r.bottom-y));if(dist<best){best=dist;choice=i}});show(choice)}function queue(){if(!queued){queued=true;requestAnimationFrame(update)}}window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);show(0);queue();document.querySelectorAll('.story-rail a').forEach(a=>a.addEventListener('click',()=>{let q=chapters.findIndex(c=>('#'+c.id)===a.getAttribute('href'));if(q>=0)show(q)}))}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();

;(()=>{
const carousel=document.querySelector('.review-carousel');if(!carousel)return;
const track=carousel.querySelector('.review-quotes'), cards=[...track.querySelectorAll('figure')],prev=carousel.querySelector('.review-prev'),next=carousel.querySelector('.review-next'),play=carousel.querySelector('.review-play');
const n=cards.length;if(n<2)return;
const clone=c=>{const el=c.cloneNode(true);el.setAttribute('aria-hidden','true');el.inert=true;el.dataset.reviewClone='true';return el};
track.prepend(...cards.map(clone));track.append(...cards.map(clone));
const step=()=>cards[1].getBoundingClientRect().left-cards[0].getBoundingClientRect().left;
const cycle=()=>cards[0].getBoundingClientRect().left-track.firstElementChild.getBoundingClientRect().left;let settle,hover=false,focus=false,visible=false,touch=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const normalize=()=>{const c=cycle();if(c<=0)return;let x=track.scrollLeft;while(x<c-2)x+=c;while(x>=2*c-2)x-=c;if(Math.abs(x-track.scrollLeft)>1)track.scrollTo({left:x,behavior:'instant'});};
track.scrollTo({left:cycle(),behavior:'instant'});
function go(dir){normalize();track.scrollBy({left:dir*step(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));
track.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(normalize,160);},{passive:true});
carousel.addEventListener('mouseenter',()=>hover=true);carousel.addEventListener('mouseleave',()=>hover=false);
carousel.addEventListener('focusin',()=>focus=true);carousel.addEventListener('focusout',e=>{if(!carousel.contains(e.relatedTarget))focus=false});
track.addEventListener('touchstart',()=>touch=true,{passive:true});track.addEventListener('touchend',()=>touch=false,{passive:true});track.addEventListener('touchcancel',()=>touch=false,{passive:true});
new IntersectionObserver(es=>{visible=es[0].isIntersecting;},{threshold:.2}).observe(carousel);
function state(){const en=document.documentElement.lang.startsWith('en');const text=paused?(en?'Start automatic scrolling':'Запустить автопрокрутку'):(en?'Pause automatic scrolling':'Приостановить автопрокрутку');play.textContent=paused?'▶':'Ⅱ';play.setAttribute('aria-label',text);play.title=text;}
play.addEventListener('click',()=>{paused=!paused;state();});state();
setInterval(()=>{if(visible&&!hover&&!focus&&!paused&&!touch&&!document.hidden)go(1)},5000);
window.addEventListener('resize',()=>{track.scrollTo({left:cycle(),behavior:'instant'});});
})();
