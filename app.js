"use strict";
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const closeMenu = (restoreFocus = false) => {
  if (!menuButton || !navigation) return;
  const wasOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  if (restoreFocus && wasOpen) menuButton.focus();
};
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation?.classList.toggle('open', open);
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(true); });
document.addEventListener('click', event => {
  if (!event.target.closest('.header-main')) closeMenu();
});
window.matchMedia('(min-width: 961px)').addEventListener('change', () => closeMenu());
document.querySelectorAll('.photo-frame img').forEach(image => {
  const unavailable = () => {
    image.classList.add('photo-unavailable');
    image.parentElement.classList.add('image-failed');
  };
  image.addEventListener('error', unavailable, { once: true });
  if (image.complete && !image.naturalWidth) unavailable();
});
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

(() => {
  const header=document.querySelector('.site-header'), bar=document.querySelector('.progress'), top=document.querySelector('.to-top');
  let tick=false;
  const onScroll=()=>{ if(tick) return; tick=true; requestAnimationFrame(()=>{
    const y=scrollY, h=document.documentElement.scrollHeight-innerHeight;
    header?.classList.toggle('compact',y>60);
    bar?.style.setProperty('--p',h>0?(y/h).toFixed(4):0);
    if(top) top.hidden=y<700;
    tick=false; }); };
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  top?.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));

  const nums=document.querySelectorAll('[data-count]');
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    const io=new IntersectionObserver((es,o)=>es.forEach(e=>{
      if(!e.isIntersecting) return; o.unobserve(e.target);
      const el=e.target, end=+el.dataset.count, node=[...el.childNodes].find(n=>n.nodeType===3), t0=performance.now();
      const step=t=>{const p=Math.min((t-t0)/600,1); node.nodeValue=Math.round(end*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step);};
      requestAnimationFrame(step);
    }),{threshold:.6});
    nums.forEach(n=>io.observe(n));
  }

  const form=document.querySelector('#quote-form');
  form?.addEventListener('submit',e=>{
    e.preventDefault();
    const d=Object.fromEntries(new FormData(form)), err=form.querySelector('.form-error');
    let bad=false;
    ['product','name'].forEach(k=>{const f=form.elements[k], miss=!d[k]?.trim(); f.closest('.field').classList.toggle('invalid',miss); f.setAttribute('aria-invalid',miss); bad=bad||miss;});
    err.hidden=!bad; err.textContent=bad?'Please choose a product or service and enter your name.':'';
    if(bad){ form.querySelector('.invalid input, .invalid select')?.focus(); return; }
    const msg=[`Hello Royal Denmas, I would like a quote.`,`Product/service: ${d.product}`,d.qty&&`Quantity: ${d.qty}`,d.dest&&`Destination: ${d.dest}`,d.note&&`Notes: ${d.note}`,`Name: ${d.name}`].filter(Boolean).join('\n');
    window.open('https://wa.me/233243514642?text='+encodeURIComponent(msg),'_blank','noopener');
  });
})();
