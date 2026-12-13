  const PHOTOS = [["p01.jpg",1440,810],["p02.jpg",1600,1066],["p03.jpg",1440,960],["p04.jpg",1440,810],["p05.jpg",1067,1600],["p06.jpg",1067,1600],["p07.jpg",1440,810],["p08.jpg",1600,1067],["p09.jpg",1600,1067],["p10.jpg",1067,1600],["p11.jpg",1067,1600],["p12.jpg",1600,1067],["p13.jpg",1600,1067],["p14.jpg",1067,1600],["p15.jpg",1067,1600],["p16.jpg",1600,1067],["p17.jpg",1600,1067],["p18.jpg",1600,1067],["p19.jpg",1067,1600],["p20.jpg",1600,1067],["p21.jpg",1600,1067],["p22.jpg",1067,1600],["p23.jpg",1600,900],["p24.jpg",1200,1600],["p25.jpg",767,1600],["p26.jpg",1200,1600],["p27.jpg",1200,1600],["p28.jpg",1200,1600],["p29.jpg",1200,1600],["p30.jpg",1200,1600],["p31.jpg",1067,1600],["p32.jpg",1067,1600],["p33.jpg",1067,1600],["p34.jpg",1067,1600],["p35.jpg",1600,1067],["p36.jpg",1067,1600],["p37.jpg",1067,1600],["p38.jpg",1067,1600],["p39.jpg",1600,1067],["p40.jpg",893,1600],["p41.jpg",1200,1600],["p42.jpg",1200,1600],["p43.jpg",1200,1600],["p44.jpg",1199,1600],["p45.jpg",1067,1600],["p46.jpg",1071,1600],["p47.jpg",1600,1066],["p48.jpg",1600,1067],["p49.jpg",1067,1600],["p50.jpg",1440,960]];

const wall = document.getElementById('wall');
const viewer = document.getElementById('viewer');
const full = document.getElementById('full');
const count = document.getElementById('count');
const scenes = [
 'Red costume against blue mountains','Sunglasses against a wooden wall','A sunlit storefront','A red sleeve against the sky','Looking up between buildings','Street portrait in sunglasses','A portrait in the mountains','Reflection in an oval mirror','At the piano','In a chair by the window','Sunlight by the piano','Beside a stained glass lamp','Seated against dark wood','Profile at the window','Eyes closed in window light','At the foot of a staircase','Seated by the clock','Leaning on a windowsill','Resting in the light','A face in a tabletop mirror','By the stairs in black and white','In a city street','With a horse under blue skies','Portraits on the grassland','Portraits at sunset','Dappled light under trees','Portraits in white','Among red metal beams','Figures in red light','An outdoor portrait sequence','Shadow on a wall','Rim light by the window','Framed by a doorway','Two people on a landing','Looking up a stairwell','Portrait by a doorway','A silhouette on the stairs','Leaning on a railing','Overhead portrait on a staircase','Faces in shadow','Light and shadow on the landing','Two portraits on the stairs','A sequence in low light','Three portraits against the mountains','Against brick and red steel','At the red ladder','By a wooden door','In front of a fountain','Leaning on brick','An overhead view of the piano'
];
let current = 0;
function show(index) {
  current = (index + PHOTOS.length) % PHOTOS.length;
  full.src = 'assets/photos/' + PHOTOS[current][0];
  full.alt = scenes[current];
  count.textContent = (current+1) + ' / ' + PHOTOS.length;
  if (!viewer.open) viewer.showModal();
  for (const n of [current+1,current-1]) {
    new Image().src = 'assets/photos/' + PHOTOS[(n+PHOTOS.length)%PHOTOS.length][0];
  }
}
PHOTOS.forEach(([file,w,h],i)=>{
  const button = document.createElement('button');
  const img = new Image(w,h);
  img.src = 'assets/photos/thumb/' + file;
  img.loading = 'lazy';
  img.alt = scenes[i];
  button.className = 'print';
  button.setAttribute('aria-label','Enlarge photo ' + (i+1) + ', ' + scenes[i]);
  button.append(img);
  button.onclick = ()=>show(i);
  wall.append(button);
});
document.querySelector('#previous').onclick = ()=>show(current-1);
document.querySelector('#next').onclick = ()=>show(current+1);
document.querySelector('#close').onclick = ()=>viewer.close();
viewer.onclick = e=>{if(e.target===viewer) viewer.close()};
viewer.onkeydown = e=>{
  if (e.key==='ArrowLeft') show(current-1);
  if (e.key==='ArrowRight') show(current+1);
};
let x;
viewer.ontouchstart = e=>{x=e.touches[0].clientX};
viewer.ontouchend = e=>{
  const dx = e.changedTouches[0].clientX-x;
  if (Math.abs(dx)>45) show(current+(dx<0 ? 1 : -1));
};
function fromLink(){
  const idx=PHOTOS.findIndex(([file])=>'#'+file.slice(0,-4)===location.hash);
  if(idx>=0)show(idx);
}
viewer.onclose = ()=>{
  if(location.hash) history.replaceState(null,'',location.pathname+location.search);
};
window.addEventListener('hashchange',fromLink);
fromLink();
