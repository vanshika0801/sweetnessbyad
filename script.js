// Curated menu: fewer dishes, each with a distinct and correctly matched photo.
const products = [
  ['Chocoburst Donut', 'Chocolate-filled bestseller', '165', 'donuts', 'assets/menu/food-01-v1.jpg', 'BESTSELLER'],
  ['Pink Sprinkle Donut', 'Pink glaze with colourful sprinkles', '109', 'donuts', 'assets/menu/food-02-v1.jpg', ''],
  ['Cinnamon Sugar Donut', 'A classic cinnamon-sugar favourite', '150', 'donuts', 'assets/menu/food-03-v1.jpg', ''],
  ['Vanilla Cream Donut', 'Soft donut with a creamy centre', '125', 'donuts', 'assets/menu/food-04-v1.jpg', ''],
  ['Chocolate Truffle Cake', 'Rich layered chocolate cake', '650', 'cakes', 'assets/menu/food-05-v1.jpg', ''],
  ['Pineapple Cake', 'Light pineapple celebration cake', '600', 'cakes', 'assets/menu/food-06-v1.jpg', ''],
  ['Triple Chocolate Mousse Cake', 'A rich chocolate celebration cake', '800', 'cakes', 'assets/menu/food-07-v1.jpg', 'CAKE PICK'],
  ['Chocolate Mousse', 'Smooth chocolate dessert', '250', 'desserts', 'assets/menu/food-08-v1.jpg', ''],
  ['Almond Cookies', 'Crunchy almond cookies', '129', 'snacks', 'assets/menu/food-09-v1.jpg', ''],
  ['Chocolate Chip Cookies', 'A buttery chocolate-chip bite', '139', 'snacks', 'assets/menu/food-10-v1.jpg', ''],
  ['Oreo Milk Shake', 'Creamy shake with Oreo and chocolate', '195', 'drinks', 'assets/oreo-shake-splash.jpg', ''],
  ['Strawberry Milk Shake', 'Strawberry shake with a fruity finish', '180', 'drinks', 'assets/strawberry-splash.jpg', ''],
  ['Classic Cold Coffee', 'Chilled coffee classic', '167', 'drinks', 'assets/menu/food-13-v1.jpg', ''],
  ['Peach Iced Tea', 'Refreshing peach iced tea', '140', 'drinks', 'assets/menu/food-15-v1.jpg', ''],
  ['Mint Mojito', 'Refreshing mint and lime cooler', '147', 'drinks', 'assets/menu/food-16-v1.jpg', ''],
];
const grid=document.getElementById('productGrid');
function render(list){grid.innerHTML=list.map(([name,desc,price,cat,img,tag])=>`<article class="product-card" data-category="${cat}"><div class="product-photo">${tag?`<span class="ribbon">${tag}</span>`:''}<img loading="lazy" src="${img}" alt="${name}"></div><div class="product-info"><div><h3>${name}</h3><p>${desc}</p></div><b>₹${price}</b></div></article>`).join('');}
render(products);
let active='all';const search=document.getElementById('menuSearch');
function applyFilters(){const q=search.value.toLowerCase().trim();render(products.filter(p=>(active==='all'||p[3]===active)&&(`${p[0]} ${p[1]}`).toLowerCase().includes(q)));}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.filter.active')?.classList.remove('active');btn.classList.add('active');active=btn.dataset.filter;applyFilters();}));search.addEventListener('input',applyFilters);
document.querySelectorAll('[data-jump="donuts"]').forEach(a=>a.addEventListener('click',()=>{active='donuts';document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter==='donuts'));applyFilters();}));
const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.12});document.querySelectorAll('.hero-copy,.section-label,.intro-grid,.section-head,.product-card,.cake-copy,.gallery-grid figure,.visit-intro,.visit-card,.reviews-inner').forEach(el=>{el.classList.add('reveal');io.observe(el);});
document.querySelectorAll('.product-card').forEach(card=>{card.addEventListener('pointermove',e=>{if(innerWidth<760)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`translateY(-7px) rotateX(${-y*5}deg) rotateY(${x*6}deg)`;});card.addEventListener('pointerleave',()=>card.style.transform='');});
const heroVisual=document.querySelector('.hero-visual');const heroFood=document.querySelector('.hero-food img');if(heroVisual&&heroFood){heroVisual.addEventListener('pointermove',e=>{if(innerWidth<760)return;const r=heroVisual.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;heroFood.style.transform=`perspective(900px) rotateX(${-y*7}deg) rotateY(${x*9-5}deg) translateZ(35px)`;});heroVisual.addEventListener('pointerleave',()=>heroFood.style.transform='');}
