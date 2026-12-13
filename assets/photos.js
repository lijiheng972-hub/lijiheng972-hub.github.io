  const PHOTOS = [["p01.jpg",1440,810],["p02.jpg",1600,1066],["p03.jpg",1440,960],["p04.jpg",1440,810],["p05.jpg",1067,1600],["p06.jpg",1067,1600],["p07.jpg",1440,810],["p08.jpg",1600,1067],["p09.jpg",1600,1067],["p10.jpg",1067,1600],["p11.jpg",1067,1600],["p12.jpg",1600,1067],["p13.jpg",1600,1067],["p14.jpg",1067,1600],["p15.jpg",1067,1600],["p16.jpg",1600,1067],["p17.jpg",1600,1067],["p18.jpg",1600,1067],["p19.jpg",1067,1600],["p20.jpg",1600,1067],["p21.jpg",1600,1067],["p22.jpg",1067,1600],["p23.jpg",1600,900],["p24.jpg",1200,1600],["p25.jpg",767,1600],["p26.jpg",1200,1600],["p27.jpg",1200,1600],["p28.jpg",1200,1600],["p29.jpg",1200,1600],["p30.jpg",1200,1600],["p31.jpg",1067,1600],["p32.jpg",1067,1600],["p33.jpg",1067,1600],["p34.jpg",1067,1600],["p35.jpg",1600,1067],["p36.jpg",1067,1600],["p37.jpg",1067,1600],["p38.jpg",1067,1600],["p39.jpg",1600,1067],["p40.jpg",893,1600],["p41.jpg",1200,1600],["p42.jpg",1200,1600],["p43.jpg",1200,1600],["p44.jpg",1199,1600],["p45.jpg",1067,1600],["p46.jpg",1071,1600],["p47.jpg",1600,1066],["p48.jpg",1600,1067],["p49.jpg",1067,1600],["p50.jpg",1440,960]];

const wall = document.getElementById('wall');
const scenes = [
 'Red costume against blue mountains','Sunglasses against a wooden wall','A sunlit storefront','A red sleeve against the sky','Looking up between buildings','Street portrait in sunglasses','A portrait in the mountains','Reflection in an oval mirror','At the piano','In a chair by the window','Sunlight by the piano','Beside a stained glass lamp','Seated against dark wood','Profile at the window','Eyes closed in window light','At the foot of a staircase','Seated by the clock','Leaning on a windowsill','Resting in the light','A face in a tabletop mirror','By the stairs in black and white','In a city street','With a horse under blue skies','Portraits on the grassland','Portraits at sunset','Dappled light under trees','Portraits in white','Among red metal beams','Figures in red light','An outdoor portrait sequence','Shadow on a wall','Rim light by the window','Framed by a doorway','Two people on a landing','Looking up a stairwell','Portrait by a doorway','A silhouette on the stairs','Leaning on a railing','Overhead portrait on a staircase','Faces in shadow','Light and shadow on the landing','Two portraits on the stairs','A sequence in low light','Three portraits against the mountains','Against brick and red steel','At the red ladder','By a wooden door','In front of a fountain','Leaning on brick','An overhead view of the piano'
];
// Each group pairs a wall text with a sequence of prints. Original file IDs stay stable.
const series = [
  [[4,1,7,44], '风是拍不到的。可有人在山前抬起手，一截衣袖就替风留了影。','The wind slips past the camera. Then someone lifts an arm against the mountains, and a sleeve gives the wind a shape.'],
  [[23,24,25,26,27,30], '在旷野里，人可以只占一小块地方。其余的，留给天色慢慢变。','In an open field a person can take up very little space. I leave the rest of the frame for the sky to change.'],
  [[3,5,6,22,28,29], '街上总有些东西抢着入镜。一个没写完的字，一辆停歪的车。后来我舍不得把它们裁掉。','The street has its own ideas about the picture. Half a word slips in, or a bike at an odd angle. I’ve grown fond of leaving them there.'],
  [[2,45,46,47,48,49], '红砖墙，木门，梯子。人从这些旧东西旁边走过，颜色忽然有了冷暖。','Brick, wood, a painted ladder. A figure passes and the red of the wall turns warm.'],
  [[8,20,21,16,13,17], '镜子里的人也在看。目光绕了一圈，最后落在了画框外的我身上。','The person in the mirror looks back. Her gaze makes a small detour and finds me just outside the frame.'],
  [[9,10,11,12,14,15,18,19,50], '窗边的光走得很慢。慢到一架琴、一把椅子，足够把一个下午分成好几段。','Light moves slowly by this window. A piano and a chair are enough to divide an afternoon into chapters.'],
  [[31,32,33,34,35,36,37,38,39,40,41,42,43], '走到楼梯转角，光只剩下窄窄的一道。等眼睛习惯了暗处，第二个人才渐渐浮现。','At the turn of the stairs the light narrows to a strip. Wait for your eyes to settle and a second figure comes into view.']
];
const names = '蓝山之下|木色|街角的字|山前的风|抬头|回身|云影|镜中人|琴前|午后|帘下|一盏灯|深色的木头|侧影|闭眼|楼梯旁|钟声以前|倚窗|小憩|另一面|黑白之间|路过|草场|天光三折|日落以前|树影|白衫|红色骨架|夜色入场|旷野来信|投影|光的边沿|门里门外|两个人|仰望|停步|剪影|扶手|俯瞰|暗处|相逢|楼梯间|光线将尽|山的三面|红砖|梯子|门前|喷泉边|靠墙|琴房一角'.split('|');
const order=series.flatMap(group=>group[0]);
let current=0;
function bilingual(node,zh,en){
  node.replaceChildren(...['zh','en'].map((lang,i)=>{
    const span=document.createElement('span');
    span.lang=lang;
    span.textContent=i?en:zh;
    return span;
  }));
}
function select(index){
  current=(index+order.length)%order.length;
  const id=order[current], [file]=PHOTOS[id-1];
  const [,zh,en]=series.find(([ids])=>ids.includes(id));
  art.src='assets/photos/'+file;
  art.alt=scenes[id-1];
  full.alt=art.alt;
  full.src=art.src;
  bilingual(one('#first'),zh,en);
  one('#caption [lang=zh]').textContent=names[id-1];
  one('#caption [lang=en]').textContent=art.alt;
  for(const el of document.querySelectorAll('#position,#large-position'))
    el.textContent=String(current+1).padStart(2,'0')+' / '+order.length;
  if(!reduced.matches){
    const visible=viewer.open?full:art;
    visible.animate([{opacity:.25},{opacity:1}],{duration:300});
  }
}
order.forEach((id,index)=>{
  const [file,w,h]=PHOTOS[id-1];
  const button=document.createElement('button');
  const img=new Image(w,h);
  img.loading='lazy';
  img.src='assets/photos/thumb/'+file;
  img.alt=names[id-1]+' · '+scenes[id-1];
  button.className='print';
  button.append(img);
  button.onclick=()=>{
    one('#collection').close();
    select(index);
    one('.frame').focus({preventScroll:true});
  };
  wall.append(button);
});
document.querySelectorAll('[data-step]').forEach(button=>{
  button.onclick=()=>select(current+Number(button.dataset.step));
});
swipe(viewer,step=>select(current+step));
swipe(one('.exhibit'),step=>select(current+step));
function openLinkedPhoto(){
  const match=location.hash.match(/^#p(\d+)$/);
  if(!match)return;
  const index=order.indexOf(Number(match[1]));
  if(index>=0){select(index);visitPanel(viewer)}
}
viewer.addEventListener('close',()=>{
  if(/^#p\d+$/.test(location.hash)) history.replaceState(null,'',location.pathname+location.search);
});
window.addEventListener('hashchange',openLinkedPhoto);
openLinkedPhoto();
