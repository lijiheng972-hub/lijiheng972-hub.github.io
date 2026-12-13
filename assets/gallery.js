const one = selector => document.querySelector(selector);
const art = one('#art');
const viewer = one('#viewer');
const full = one('#full');
const language = one('.language');
const activePanel = () => one('dialog[open]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
language.onclick = () => {
  const root = document.documentElement;
  root.lang = root.lang === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem('gallery-language',root.lang); } catch {}
};
function visitPanel(panel) {
  if (!panel.open) {
    panel.showModal();
    panel.scrollTop=0;
    if(!reduced.matches) panel.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:260});
  }
}
one('.frame').onclick = () => {
  full.src = art.src;
  full.alt = art.alt;
  visitPanel(viewer);
};
document.querySelectorAll('[data-panel]').forEach(el=>{
  el.onclick=()=>visitPanel(document.getElementById(el.dataset.panel));
});
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(dialog===viewer || e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)dialog.close();
  });
  dialog.onclose=()=>{
    if(location.hash==='#contact'||dialog.id==='notes') history.replaceState(null,'',location.pathname+location.search);
  };
});
function route(){
  const target=document.getElementById(location.hash.slice(1));
  if(!target){
    if(activePanel() && ['contact','notes'].includes(activePanel().id))activePanel().close();
    return;
  }
  if(target.id==='contact')visitPanel(target);
  if(target.classList.contains('entry')){
    const notes=one('#notes');
    visitPanel(notes);
    notes.scrollTop=target.offsetTop-notes.querySelector('.bar').offsetHeight;
  }
}
window.addEventListener('hashchange',route);
route();
function changeRoom(direction){
  const link=one(direction<0?'.before':'.after');
  location.assign(link.href);
}
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  const step=e.key==='ArrowLeft'?-1:1;
  if(document.body.classList.contains('photos')&&(!activePanel()||viewer.open))one('[data-step="'+step+'"]').click();
  else if(!activePanel())changeRoom(step);
});
function swipe(element,callback){
  let start;
  element.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  element.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)callback(dx<0?1:-1);
    start=null;
  });
}
swipe(one('main'),step=>{
  if(!activePanel()&&!document.body.classList.contains('photos'))changeRoom(step);
});
