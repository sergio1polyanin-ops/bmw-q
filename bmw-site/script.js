const h=React.createElement,{useState,useEffect}=React;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// id, название, год, л.с., км/ч, 0–100, двигатель, категории, описание, салон
const CARS=[
['m2','M2',2023,480,250,4.0,'3.0 R6 битурбо',['m','coupe'],'Компактное заднеприводное купе с коротким характером.','Изогнутый дисплей и спортивные сиденья.'],
['m3','M3 Competition xDrive',2021,530,250,3.5,'3.0 R6 битурбо',['m','sedan'],'Спортивный седан на каждый день и для трека.','Посадка с ориентацией на водителя, карбоновые акценты.'],
['m4','M4 Competition xDrive',2021,530,250,3.5,'3.0 R6 битурбо',['m','coupe'],'Купе с крупной решёткой и широкими арками.','Глубокие сиденья и кнопки режимов M на руле.'],
['m5','M5',2024,727,250,3.5,'4.4 V8 битурбо, гибрид',['m','sedan'],'Бизнес-седан с гибридной силовой установкой.','Широкий изогнутый дисплей и многофункциональные сиденья.'],
['m8','M8 Competition Coupé',2019,625,250,3.2,'4.4 V8 битурбо',['m','coupe'],'Большое гран-туризмо с характером суперкара.','Кожаная отделка и низкая посадка.'],
['x5','X5 xDrive40i',2023,381,250,5.4,'3.0 R6 турбо, мягкий гибрид',['x'],'Просторный и универсальный кроссовер.','Высокая посадка, изогнутый дисплей.'],
['x6','X6 xDrive40i',2023,381,250,5.4,'3.0 R6 турбо, мягкий гибрид',['x'],'Кроссовер с купеобразной крышей.','Салон в духе X5 с более спортивным силуэтом крыши.'],
['x7','X7 xDrive40i',2022,381,250,5.8,'3.0 R6 турбо, мягкий гибрид',['x'],'Самый большой кроссовер марки с тремя рядами.','Три ряда сидений и панорамная крыша.'],
['i4','i4 M50',2021,544,225,3.9,'Два электромотора',['ev','m'],'Электрический пятидверный гран-купе.','Изогнутый дисплей и тихий салон.'],
['i7','i7 xDrive60',2022,544,240,4.7,'Два электромотора',['ev','sedan'],'Электрический представительский седан.','Акцент на комфорт задних пассажиров.']];
const HIST=[['1916','Основание','Начало истории компании с авиационных двигателей.'],['1923–1928','Первая техника','Мотоцикл R 32, затем первые автомобили после покупки завода в Айзенахе.'],['1972','Рождение M','Создано подразделение BMW Motorsport.'],['1978–1986','Легенды','Суперкар M1, затем M5 и M3 первого поколения.'],['2013','Электричество','Серийный электромобиль i3.'],['Сегодня','Технологии','Электромобили, гибриды M и платформа Neue Klasse.']];

function Photo({c,src,t}){return h('div',{className:'ph'},c[1].split(' ')[0],h('img',{src:src||'images/'+c[0]+'.jpg',alt:'BMW '+c[1],key:src||c[0],onError:e=>e.target.style.display='none'}))}
function magnet(e){if(calm||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.transform=`translate(${(e.clientX-r.x-r.width/2)*.2}px,${(e.clientY-r.y-r.height/2)*.3}px)`}
const Btn=(href,text,main)=>h('a',{href,className:'btn'+(main?' main':''),onPointerMove:magnet,onPointerLeave:e=>e.currentTarget.style.transform=''},text);
const Card=(c,pics)=>h('a',{key:c[0],href:'#'+c[0],className:'card rv'},h(Photo,{c,src:(pics[c[0]]||[])[0]}),h('div',{className:'pad'},h('h3',null,'BMW '+c[1]),h('div',{className:'mute'},`${c[2]} · ${c[3]} л.с. · ${c[4]} км/ч · ${c[5]} с`),h('div',{className:'mute'},c[6]),h('p',null,'Подробнее')));

function Catalog({pics}){const[f,set]=useState('all');return h('section',{id:'list'},h('h2',null,'Модели'),h('div',{className:'tabs'},[['all','Все'],['m','M-серия'],['x','X-серия'],['sedan','Седаны'],['coupe','Купе'],['ev','Электро']].map(([k,n])=>h('button',{key:k,className:f===k?'on':'',onClick:()=>set(k)},n))),h('div',{className:'grid'},CARS.filter(c=>f==='all'||c[7].includes(f)).map(c=>Card(c,pics))))}

function Detail({c,pics,add}){const list=pics[c[0]]||[],[i,setI]=useState(0),[tab,setTab]=useState(0);
const tabs=[['Экстерьер',c[8]],['Интерьер',c[9]],['Двигатель',c[6]+'. Мощность '+c[3]+' л.с.']];
return h('section',null,h('a',{href:'#catalog'},'‹ К каталогу'),h('h2',null,'BMW '+c[1]),h(Photo,{c,src:list[i%(list.length||1)]}),
h('div',{className:'tabs'},list.length>1&&h('button',{onClick:()=>setI(i+1)},'Следующее фото'),h('label',{className:'btn'},'Добавить свои фото',h('input',{type:'file',accept:'image/*',multiple:true,hidden:true,onChange:e=>add(c[0],[...e.target.files].map(x=>URL.createObjectURL(x)))}))),
h('div',{className:'specs'},[[c[3],'л.с.'],[c[4],'км/ч, максимум'],[c[5],'с до 100 км/ч'],[c[2],'год выпуска']].map(([v,n])=>h('div',{key:n},h('b',null,v),n))),
h('div',{className:'tabs'},tabs.map((t,k)=>h('button',{key:k,className:tab===k?'on':'',onClick:()=>setTab(k)},t[0]))),h('p',null,tabs[tab][1]),h('p',{className:'mute'},'Характеристики ориентировочные и зависят от рынка и комплектации.'))}

function History(){const[o,set]=useState(0);return h('section',null,h('h2',null,'История'),h('div',{className:'time'},HIST.map((x,k)=>h('div',{key:k,className:'rv'},h('button',{className:o===k?'on':'',onClick:()=>set(k)},x[0]+'  '+x[1]),o===k&&h('p',null,x[2])))))}

function Home({pics}){return h(React.Fragment,null,h('section',{className:'hero'},h('div',{className:'glow'}),h('div',{className:'in-a stripe'}),h('h1',{className:'in-a'},'BMW'),h(Photo,{c:CARS[3],src:(pics.m5||[])[0]}),h('p',{className:'in-a'},'THE ULTIMATE DRIVING MACHINE'),h('div',{className:'tabs in-a'},Btn('#catalog','Исследовать модели',1),Btn('#history','Узнать больше'))),
h('section',{className:'rv'},h('h2',null,'BMW M Performance'),h('p',{className:'mute'},'Техника, выросшая из автоспорта.'),Btn('#m','Открыть раздел M',1)))}

function App(){const[r,setR]=useState(location.hash.slice(1)||'home'),[open,setOpen]=useState(false),[pics,setP]=useState({});
useEffect(()=>{const f=()=>{setR(location.hash.slice(1)||'home');setOpen(false);scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
useEffect(()=>{if(!calm&&window.gsap){gsap.fromTo('main',{opacity:0},{opacity:1,duration:.6});gsap.fromTo('.in-a',{y:60,opacity:0},{y:0,opacity:1,stagger:.15,duration:1,ease:'power3.out'})}},[r]);
useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')));document.querySelectorAll('.rv').forEach(e=>io.observe(e));return()=>io.disconnect()});
useEffect(()=>{const f=()=>{const g=document.querySelector('.glow');if(g&&!calm)g.style.translate=`0 ${scrollY*.35}px`};addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
const c=CARS.find(x=>x[0]===r);
const page=c?h(Detail,{key:r,c,pics,add:(id,u)=>setP(p=>({...p,[id]:[...(p[id]||[]),...u]}))}):r==='catalog'?h(Catalog,{pics}):r==='history'?h(History):r==='m'?h('section',null,h('h1',null,'M'),h('div',{className:'stripe'}),h('div',{className:'grid'},CARS.slice(0,5).map(x=>Card(x,pics)))):EXTRA[r]?h(EXTRA[r]):h(Home,{pics});
return h(React.Fragment,null,h('nav',null,h('a',{href:'#home'},h('b',null,'BMW')),h('button',{onClick:()=>setOpen(!open),'aria-expanded':open},open?'Закрыть':'Меню'),h('div',{className:'menu'+(open?' open':''),inert:open?undefined:''},[['home','Главная'],['catalog','Каталог'],['m','M Performance'],['history','История'],...LINKS].map(([k,n])=>h('a',{key:k,href:'#'+k},n)))),h('main',null,page),h('footer',null,'Неофициальный фан-портал. Не связан с BMW AG.'),h('button',{className:'up',onClick:()=>scrollTo({top:0,behavior:'smooth'}),'aria-label':'Наверх'},'↑'))}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
