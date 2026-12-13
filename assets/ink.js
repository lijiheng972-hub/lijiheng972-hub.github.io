// Let the real type show through everywhere except the small wake of the pointer.
const nameplate = document.querySelector('.brush');
const letters = nameplate.firstElementChild;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = {x: 0, y: 0, active: false};
const ink = document.createElement('canvas');
ink.style.cssText = 'position:absolute;inset:-40px;pointer-events:none';
ink.ariaHidden = 'true';
nameplate.append(ink);
const ctx = ink.getContext('2d');
let grains = [], frame, radius, strength = 0;

function measure() {
  const box = nameplate.getBoundingClientRect();
  const type = getComputedStyle(nameplate);
  const size = parseFloat(type.fontSize);
  const ratio = Math.min(2, devicePixelRatio);
  const w = box.width + 80, h = box.height + 80;
  ink.width = w * ratio;
  ink.height = h * ratio;
  ink.style.width = 'calc(100% + 80px)';
  ink.style.height = 'calc(100% + 80px)';
  ctx.scale(ratio,ratio);
  radius = Math.min(size * .25, 28);
  const sample = document.createElement('canvas');
  sample.width = w; sample.height = h;
  const s = sample.getContext('2d');
  s.font = '400 ' + size + 'px Brush';
  s.letterSpacing = type.letterSpacing;
  const metrics = s.measureText(letters.textContent);
  const baseline = h/2 + (metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent)/2;
  s.fillText(letters.textContent, 40, baseline);
  const pixels = s.getImageData(0,0,sample.width,sample.height).data;
  grains = [];
  for(let i=3;i<pixels.length;i+=4) {
    if(pixels[i] > 90 && Math.random() < .45)
      grains.push({x:(i>>2)%sample.width,y:Math.floor((i>>2)/sample.width),a:Math.random()*6.28,d:Math.random()*.9+.1,r:Math.random()+.45,t:0});
  }
}
function draw(){
  ctx.clearRect(0,0,ink.width,ink.height);
  ctx.fillStyle = '#271f18';
  strength += ((pointer.active ? 1 : 0) - strength) * .2;
  const area = radius * strength;
  letters.style.maskImage = area < 1 ? '' :
    `radial-gradient(circle ${area}px at ${pointer.x-16}px ${pointer.y-16}px, #0002, #000 100%)`;
  let alive = area >= 1 && !pointer.active;
  for(const g of grains) {
    const dx = g.x-pointer.x, dy = g.y-pointer.y;
    const force = pointer.active ? Math.max(0,1-(dx*dx+dy*dy)/(radius*radius)) : 0;
    if (Math.abs(force - g.t) > .01) alive = true;
    g.t += (force - g.t) * (force > g.t ? .24 : .085);
    if (g.t < .01) continue;

    const offset = g.t*g.d*radius;
    ctx.globalAlpha = Math.min(.88,g.t*2);
    ctx.fillRect(g.x+Math.cos(g.a)*offset,g.y+(Math.sin(g.a)-.6)*offset,g.r,g.r);
  }
  frame = alive ? requestAnimationFrame(draw) : null;
}
nameplate.addEventListener('pointermove', e=>{
  if(motion.matches || !radius) return;
  const b = ink.getBoundingClientRect();
  pointer.x=e.clientX-b.left; pointer.y=e.clientY-b.top; pointer.active=true;
  if(!frame) frame=requestAnimationFrame(draw);
});
function release(){
  pointer.active=false;
  if(!frame) frame=requestAnimationFrame(draw);
}
nameplate.addEventListener('pointerleave',release);
nameplate.addEventListener('pointercancel',release);
nameplate.addEventListener('pointerup',release);
document.fonts.ready.then(()=>new ResizeObserver(measure).observe(nameplate));
