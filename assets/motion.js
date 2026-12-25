(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  const body = document.body;
  const first = !sessionSeen();
  function sessionSeen(){try{return sessionStorage.getItem('ss-visited') === '1'}catch{return false}}
  try{sessionStorage.setItem('ss-visited','1')}catch{}
  const loader = document.createElement('div'); loader.className='ss-loader'; loader.setAttribute('aria-hidden','true');
  loader.innerHTML='<div class="ss-loader-inner"><img src="assets/home/IMG/web latest (1) (1).png" alt="">SPOONSAUCERY<div class="ss-loader-track"></div></div>';
  body.append(loader);
  const start=performance.now(); let done=false;
  function finish(){if(done)return;done=true;body.classList.add('ss-ready');loader.classList.add('done');setTimeout(()=>loader.remove(),500);}
  function ready(){setTimeout(finish,Math.max(0,(first?850:350)-(performance.now()-start)))}
  if(document.readyState==='complete')ready();else window.addEventListener('load',ready,{once:true});setTimeout(finish,1600);
  const groups=['.welcome-text > *','.product-left-pattern','.product-right-details > *','.features-title','.feature-item','.feedback-title','.feedback-card','.cta-title','.main-title','.menu-card','.page-title','.note-wrapper','.location-box','.split-text','.split-image','.takeout-section > :not(.ribbon-container)','.contact-card h1','.form-group','.message-group','.send-container','.ribbon-container'];
  if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ss-visible');obs.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px 20px 0px'});document.querySelectorAll(groups.join(',')).forEach((el,i)=>{el.classList.add('ss-reveal');el.style.setProperty('--ss-delay',`${(i%3)*85}ms`);obs.observe(el)});}
  document.querySelectorAll('.welcome-text,.featured-product,.features-section,.feedback-section,.cta-banner,.about-hero,.split-section,.takeout-section,.contact-section').forEach(el=>el.classList.add('ss-ambient'));
  if(document.querySelector('.menu-section'))body.classList.add('ss-menu-page');
  const progress=document.createElement('div');progress.className='ss-progress';progress.setAttribute('aria-hidden','true');body.append(progress);
  let scrollPending=false;function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;scrollPending=false}window.addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateScroll)}},{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
  if(matchMedia('(hover: hover) and (pointer: fine)').matches){
    const pointer=document.createElement('div');pointer.className='ss-pointer';pointer.setAttribute('aria-hidden','true');body.append(pointer);
    let pending=false,x=0,y=0;window.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;x=e.clientX;y=e.clientY;pointer.classList.add('on');pointer.classList.toggle('hot',!!e.target.closest('a,button,input,textarea,.menu-card'));if(!pending){pending=true;requestAnimationFrame(()=>{pointer.style.left=x+'px';pointer.style.top=y+'px';pending=false})}},{passive:true});document.documentElement.addEventListener('pointerleave',()=>pointer.classList.remove('on'));window.addEventListener('blur',()=>pointer.classList.remove('on'));
    document.querySelectorAll('.menu-card,.feedback-card,.feature-item,.scalloped-note,.split-image:not(.menu-showcase),.basket-wrapper').forEach(el=>{el.classList.add('ss-tilt');el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--ss-rx',`${(0.5-(e.clientY-r.top)/r.height)*9}deg`);el.style.setProperty('--ss-ry',`${((e.clientX-r.left)/r.width-0.5)*9}deg`)});el.addEventListener('pointerleave',()=>{el.style.setProperty('--ss-rx','0deg');el.style.setProperty('--ss-ry','0deg')});});
  }
  window.addEventListener('pageshow',e=>{if(e.persisted)finish()});
})();
