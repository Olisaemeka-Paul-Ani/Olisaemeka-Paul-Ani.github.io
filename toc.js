// Highlights the current section in the article contents list.
// The current section is the last heading whose top has passed 30% of the viewport.
(() => {
  const links = [...document.querySelectorAll('.toc a[href^="#"]')];
  if (!links.length) return;
  const heads = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));

  let queued = false;
  function update() {
    queued = false;
    const line = window.innerHeight * 0.3;
    let current = -1;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < line) current = i; });
    links.forEach((a, i) => {
      if (i === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }

  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
})();
