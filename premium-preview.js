(function(){function current(){return document.documentElement.dataset.theme==='light'?'light':'dark'}function sync(){let b=document.getElementById('pp-theme-toggle');if(!b)return;let d=current()==='dark',ru=document.documentElement.lang.startsWith('ru');let label=d?(ru?'Светлая':'Light'):(ru?'Тёмная':'Dark');let shape=d?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42"/>':'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>';b.innerHTML='<svg class="pp-theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shape+'</svg><span class="pp-theme-label">'+label+'</span>';b.setAttribute('aria-pressed',String(d));b.setAttribute('aria-label',d?(ru?'Переключить на светлую тему':'Switch to light theme'):(ru?'Переключить на тёмную тему':'Switch to dark theme'))}document.addEventListener('DOMContentLoaded',()=>{let b=document.getElementById('pp-theme-toggle');if(!b){b=document.createElement('button');b.id='pp-theme-toggle';b.className='pp-theme';b.style.cssText='position:fixed;right:12px;top:12px;z-index:100';document.body.appendChild(b)}sync();b.addEventListener('click',()=>{let theme=current()==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('pz-theme',theme)}catch(e){}sync()});document.querySelectorAll('.pp-viewer').forEach(v=>{let display=v.querySelector('.pp-full'),thumbs=[...v.querySelectorAll('[data-preview]')],count=v.querySelector('.pp-index'),idx=0;function show(i){idx=(i+thumbs.length)%thumbs.length;display.src=thumbs[idx].dataset.preview;thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===idx)));count.textContent=(idx+1)+' / '+thumbs.length;let thumb=thumbs[idx],strip=thumb.parentElement,tr=thumb.getBoundingClientRect(),sr=strip.getBoundingClientRect();let dy=tr.bottom>sr.bottom?tr.bottom-sr.bottom:tr.top<sr.top?tr.top-sr.top:0,dx=tr.right>sr.right?tr.right-sr.right:tr.left<sr.left?tr.left-sr.left:0;if(dx||dy)strip.scrollBy({top:dy,left:dx,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}thumbs.forEach((b,i)=>b.addEventListener('click',()=>show(i)));v.querySelector('[data-prev]').addEventListener('click',()=>show(idx-1));v.querySelector('[data-next]').addEventListener('click',()=>show(idx+1));show(0)})})})();
/* Collapse the mobile disclosure menu before the anchor's default navigation. */
;(()=>{function init(){const menus=[...document.querySelectorAll('details.pp-mobile')];if(!menus.length)return;for(const m of menus){m.addEventListener('click',e=>{if(e.target.closest('.pp-menu a'))m.open=false;});}document.addEventListener('click',e=>{for(const m of menus)if(m.open&&!m.contains(e.target))m.open=false;});document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const m of menus)if(m.open){m.open=false;m.querySelector('summary')?.focus();}});window.addEventListener('hashchange',()=>menus.forEach(m=>m.open=false));window.addEventListener('pageshow',()=>menus.forEach(m=>m.open=false));}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();

;(()=>{function init(){const wraps=[...document.querySelectorAll('.skin-points-wrap')];for(const wrap of wraps){const trigger=wrap.querySelector('.skin-points-trigger');function show(open){wrap.classList.toggle('is-open',open);trigger.setAttribute('aria-expanded',String(open));}trigger.addEventListener('click',()=>show(!wrap.classList.contains('is-open')));document.addEventListener('click',e=>{if(!wrap.contains(e.target))show(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'){show(false);if(wrap.contains(document.activeElement))trigger.focus()}});}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
/* Preview-only ambient effect for Fire Storm; reuse the current original screenshot. */
;(()=>{function init(){
  for(const stage of document.querySelectorAll('.skin-stage')){
    const display=stage.querySelector('.pp-full');
    if(!display || !/skin_fire_storm_preview_\d+\.webp$/.test(display.getAttribute('src')||'') || getComputedStyle(stage).getPropertyValue('--skin-ambient-enabled').trim()!=='1')continue;
    const bg=document.createElement('div');bg.className='skin-ambient';bg.setAttribute('aria-hidden','true');
    const layers=[new Image(),new Image()];layers.forEach(img=>{img.alt='';img.decoding='async';bg.appendChild(img)});stage.prepend(bg);
    let active=0,revision=0;
    layers[0].src=display.src;layers[0].classList.add('is-active');
    async function sync(){const url=display.src,ticket=++revision;if(layers[active].src===url)return;
      const next=1-active;layers[next].src=url;try{await layers[next].decode()}catch(e){return}
      if(ticket!==revision || display.src!==url)return;
      layers[next].classList.add('is-active');layers[active].classList.remove('is-active');active=next;
    }
    new MutationObserver(sync).observe(display,{attributes:true,attributeFilter:['src']});
  }
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()})();

/* Shared gallery navigation for existing detail pages; homepage has static links. */
;(()=>{function init(){
  const ru=document.documentElement.lang.toLowerCase().startsWith('ru'),url=ru?'/skiny/':'/en/skins/';
  for(const menu of document.querySelectorAll('.site-header .top-nav,.site-header .pp-menu')){
    if([...menu.querySelectorAll('a')].some(a=>a.getAttribute('href')===url))continue;
    const customization=[...menu.querySelectorAll('a')].find(a=>a.getAttribute('href')===(ru?'/#visual':'/en/#visual'));
    if(!customization)continue;
    const link=document.createElement('a');link.href=url;link.textContent='Skins';
    customization.insertAdjacentElement('afterend',link);
  }
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init()})();
