/**
 * Repères de navigation communs à toutes les pages :
 *   - la barre de lecture de l'en-tête ([data-scroll-progress]) ;
 *   - le sommaire des sous-pages ([data-toc]) qui suit la section en cours.
 */

export function initScrollProgress(bar) {
  if (!bar) return;

  let scheduled = false;
  function update() {
    scheduled = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    bar.style.setProperty('--progress', progress.toFixed(4));
  }

  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}

export function initTableOfContents(toc) {
  if (!toc) return;

  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const marker = toc.querySelector('.toc__marker');
  const sections = links
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter(Boolean);
  const horizontal = () => getComputedStyle(toc.querySelector('.toc__list')).display === 'flex';

  function setActive(id) {
    for (const link of links) {
      const active = link.hash === `#${id}`;
      if (active) {
        link.setAttribute('aria-current', 'true');
        moveMarker(link);
        revealInBar(link);
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }

  function moveMarker(link) {
    if (!marker) return;
    // Position relative au sommaire, qui est le conteneur positionné du repère.
    const y = link.getBoundingClientRect().top - toc.getBoundingClientRect().top;
    marker.style.setProperty('--marker-y', `${y}px`);
    marker.style.setProperty('--marker-h', `${link.offsetHeight}px`);
  }

  // Sur mobile, le sommaire est une barre horizontale : on fait défiler la barre, pas la page.
  function revealInBar(link) {
    if (!horizontal()) return;
    const list = link.closest('.toc__list');
    const left = link.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2;
    list.scrollTo({ left, behavior: 'smooth' });
  }

  // La section active est la dernière dont le haut a passé le tiers supérieur de l'écran.
  let scheduled = false;
  function update() {
    scheduled = false;
    const line = window.innerHeight * 0.33;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) current = section;
    }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    setActive((atBottom ? sections[sections.length - 1] : current).id);
  }

  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}
