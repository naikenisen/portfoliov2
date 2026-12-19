// Galerie de la page Peintures : dévoile les toiles au défilement et les ouvre en plein écran.
// Visionneuse : flèches gauche et droite pour changer de toile, Échap pour fermer (natif de <dialog>).

export function initGallery(gallery) {
  if (!gallery) return;

  const works = [...gallery.querySelectorAll('.work')];
  revealOnScroll(works);
  initLightbox(works, document.querySelector('[data-lightbox]'));
}

function revealOnScroll(works) {
  if (!('IntersectionObserver' in window)) {
    works.forEach((work) => work.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

  works.forEach((work) => observer.observe(work));
}

function initLightbox(works, dialog) {
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const image = dialog.querySelector('[data-lightbox-img]');
  const caption = dialog.querySelector('[data-lightbox-caption]');
  let current = 0;
  let opener = null;

  const show = (index) => {
    current = (index + works.length) % works.length;
    const work = works[current];
    const source = work.querySelector('img');
    image.src = source.dataset.full || source.currentSrc || source.src;
    image.alt = source.alt;
    const number = work.querySelector('.work__number')?.textContent ?? '';
    const title = work.querySelector('.work__title')?.textContent ?? '';
    const meta = work.querySelector('.work__meta')?.textContent ?? '';
    caption.innerHTML = '';
    const strong = document.createElement('b');
    strong.textContent = `N° ${number}`;
    caption.append(strong, `${title} · ${meta}`);
  };

  works.forEach((work, index) => {
    work.querySelector('[data-lightbox-open]')?.addEventListener('click', (event) => {
      opener = event.currentTarget;
      show(index);
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
  });

  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(current + 1));
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  // Un clic en dehors de la toile et des boutons ferme la visionneuse
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.classList.contains('lightbox__figure')) dialog.close();
  });

  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    opener?.focus();
  });
}
