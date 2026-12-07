// Curated menu: use the image files stored in the repository root.
const products = [
  ['Chocoburst Donut', 'Chocolate-filled bestseller', '165', 'donuts', './food-01-v1.jpg', 'BESTSELLER'],
  ['Pink Sprinkle Donut', 'Pink glaze with colourful sprinkles', '109', 'donuts', './food-02-v1.jpg', ''],
  ['Cinnamon Sugar Donut', 'A classic cinnamon-sugar favourite', '150', 'donuts', './food-03-v1.jpg', ''],
  ['Vanilla Cream Donut', 'Soft donut with a creamy centre', '125', 'donuts', './food-04-v1.jpg', ''],
  ['Chocolate Truffle Cake', 'Rich layered chocolate cake', '650', 'cakes', './food-05-v1.jpg', ''],
  ['Pineapple Cake', 'Light pineapple celebration cake', '600', 'cakes', './food-06-v1.jpg', ''],
  ['Triple Chocolate Mousse Cake', 'A rich chocolate celebration cake', '800', 'cakes', './food-07-v1.jpg', 'CAKE PICK'],
  ['Chocolate Mousse', 'Smooth chocolate dessert', '250', 'desserts', './food-08-v1.jpg', ''],
  ['Almond Cookies', 'Crunchy almond cookies', '129', 'snacks', './food-09-v1.jpg', ''],
  ['Chocolate Chip Cookies', 'A buttery chocolate-chip bite', '139', 'snacks', './food-10-v1.jpg', ''],
  ['Oreo Milk Shake', 'Creamy shake with Oreo and chocolate', '195', 'drinks', './oreo-shake-splash.png', ''],
  ['Strawberry Milk Shake', 'Strawberry shake with a fruity finish', '180', 'drinks', './strawberry-splash.png', ''],
  ['Classic Cold Coffee', 'Chilled coffee classic', '167', 'drinks', './food-13-v1.jpg', ''],
  ['Peach Iced Tea', 'Refreshing peach iced tea', '140', 'drinks', './food-15-v1.jpg', ''],
  ['Mint Mojito', 'Refreshing mint and lime cooler', '147', 'drinks', './food-16-v1.jpg', ''],
];

// The HTML also refers to an assets/ folder, but the images are in the root.
// Correct those existing image references before the browser finishes loading them.
function fixImagePath(image) {
  const original = image.getAttribute('src');
  if (!original || /^(https?:|data:|\/\/)/i.test(original)) return;

  let path = original.replace(/^\.\//, '').replace(/^assets\//, '').replace(/^menu\//, '');
  if (path === 'oreo-shake-splash.jpg') path = 'oreo-shake-splash.png';
  if (path === 'strawberry-splash.jpg') path = 'strawberry-splash.png';
  image.src = `./${path}`;
}

document.querySelectorAll('img').forEach(fixImagePath);

const grid = document.getElementById('productGrid');
function render(list) {
  if (!grid) return;
  grid.innerHTML = list.map(([name, desc, price, category, image, tag]) => `
    <article class="product-card" data-category="${category}">
      <div class="product-photo">${tag ? `<span class="ribbon">${tag}</span>` : ''}
        <img src="${image}" alt="${name}" loading="lazy">
      </div>
      <div class="product-info"><span class="product-category">${category}</span>
        <h3>${name}</h3><p>${desc}</p><strong class="product-price">₹${price}</strong>
      </div>
    </article>`).join('');
}
render(products);

let active = 'all';
const search = document.getElementById('menuSearch');
function applyFilters() {
  const query = search ? search.value.toLowerCase().trim() : '';
  render(products.filter(product =>
    (active === 'all' || product[3] === active) &&
    `${product[0]} ${product[1]}`.toLowerCase().includes(query)
  ));
}
search?.addEventListener('input', applyFilters);
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    active = button.dataset.filter || 'all';
    applyFilters();
  });
});
document.querySelectorAll('[data-jump="donuts"]').forEach(link => {
  link.addEventListener('click', () => {
    active = 'donuts';
    document.querySelectorAll('.filter').forEach(button =>
      button.classList.toggle('active', button.dataset.filter === 'donuts')
    );
    applyFilters();
  });
});

const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  nav?.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(nav?.classList.contains('open')));
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.hero-copy, .section, .product-card').forEach(element => observer.observe(element));
} else {
  document.querySelectorAll('.hero-copy, .section, .product-card').forEach(element => element.classList.add('visible'));
}
