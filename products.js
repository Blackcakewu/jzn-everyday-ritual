const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '關閉' : '選單';
});

document.querySelectorAll('.product-filter').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.product-filter').forEach((item) => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  let visible = 0;
  document.querySelectorAll('.product-card').forEach((card) => {
    const show = filter === 'all' || card.dataset.category === filter;
    card.hidden = !show;
    if (show) visible += 1;
  });
  document.querySelector('#filter-count').textContent = `目前顯示 ${visible} 款餅盒`;
}));
