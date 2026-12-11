// Pipeline draw-in: plays once when the page loads.
document.documentElement.classList.add('js');
requestAnimationFrame(() => document.documentElement.classList.add('play'));

// Blur on scroll, both ways: blocks sharpen as they come into view
// and blur away again as they leave, so scrolling back replays it.
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((e) => e.target.classList.toggle('in', e.isIntersecting));
}, { rootMargin: '-6% 0px -6% 0px', threshold: 0.05 });
document.querySelectorAll('.reveal').forEach((el) => revealer.observe(el));

// Header: highlight the section you're reading.
const links = new Map([...document.querySelectorAll('.top nav a')].map((a) => [a.getAttribute('href').slice(1), a]));
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    const link = links.get(e.target.id);
    if (link && e.isIntersecting) {
      links.forEach((l) => l.classList.remove('on'));
      link.classList.add('on');
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

// YouTube: show the thumbnail, load the player only when clicked.
document.querySelectorAll('.yt').forEach((box) => {
  const id = box.dataset.id;
  box.style.backgroundImage = `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`;
  const btn = document.createElement('button');
  btn.setAttribute('aria-label', `Play video: ${box.dataset.title}`);
  const inCard = box.closest('.vcard');
  if (inCard) {
    const t = document.createElement('p');
    t.className = 'vtitle';
    t.textContent = box.dataset.title;
    inCard.appendChild(t);
  } else {
    btn.innerHTML = `<span>${box.dataset.title}</span>`;
  }
  btn.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    f.title = box.dataset.title;
    f.allow = 'autoplay; encrypted-media; picture-in-picture';
    f.allowFullscreen = true;
    box.replaceChildren(f);
  });
  box.appendChild(btn);
});

// Slide galleries: arrows step through the screenshots.
document.querySelectorAll('.carousel').forEach((car) => {
  const slides = [...car.querySelectorAll('.slide')];
  const count = car.querySelector('.slide-count');
  const text = car.querySelector('.slide-text');
  let i = 0;
  const show = (n) => {
    slides[i].classList.remove('is-on');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-on');
    count.textContent = `${i + 1} / ${slides.length}`;
    text.textContent = slides[i].dataset.cap;
  };
  car.querySelector('.next').addEventListener('click', () => show(i + 1));
  car.querySelector('.prev').addEventListener('click', () => show(i - 1));
});

// Screenshots open full size.
const box = document.querySelector('.lightbox');
const big = box.querySelector('img');
document.querySelectorAll('.shot').forEach((s) => {
  s.addEventListener('click', () => {
    big.src = s.dataset.full;
    big.alt = s.querySelector('img').alt;
    box.showModal();
  });
});
box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
