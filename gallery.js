const $ = selector => document.querySelector(selector);
const cards = $('#cards');
const lightbox = $('#lightbox');
let filter = 'الكل';
let visibleArt = [];
let current = 0;

function render() {
  visibleArt = artworks.filter(item => filter === 'الكل' || item.category === filter);
  cards.replaceChildren();
  $('#empty-gallery').hidden = visibleArt.length > 0;
  $('#count').textContent = visibleArt.length + ' أعمال';
  visibleArt.forEach((item, index) => {
    const button = document.createElement('button');
    button.className = 'art-card';
    const picture = document.createElement('div');
    picture.className = 'picture';
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title;
    img.loading = 'lazy';
    const arrow = document.createElement('span');
    arrow.className = 'card-arrow';
    arrow.textContent = '↗';
    picture.append(img, arrow);
    const meta = document.createElement('div');
    meta.className = 'card-meta';
    const title = document.createElement('strong');
    title.textContent = item.title;
    const category = document.createElement('span');
    category.textContent = item.category;
    meta.append(title, category);
    button.append(picture, meta);
    button.addEventListener('click', () => { current = index; showArt(); lightbox.showModal(); });
    cards.append(button);
  });
}
function showArt() {
  const item = visibleArt[current];
  if (!item) return;
  $('#large-image').src = item.src;
  $('#large-image').alt = item.title;
  $('#large-title').textContent = item.title;
  $('#large-category').textContent = item.category;
}
function step(amount) {
  if (!visibleArt.length) return;
  current = (current + amount + visibleArt.length) % visibleArt.length;
  showArt();
}
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('selected', b === button));
    render();
  });
});
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => document.getElementById(button.dataset.close).close());
});
$('#prev').addEventListener('click', () => step(-1));
$('#next').addEventListener('click', () => step(1));
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') step(1);
  if (event.key === 'ArrowRight') step(-1);
});
render();
