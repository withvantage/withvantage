let cleanup: (() => void) | undefined;

function connectHero() {
  cleanup?.();
  const hero = document.querySelector('.section_header80');
  const trigger = hero?.querySelector('.header80_ix-trigger');
  const left = hero?.querySelector<HTMLElement>('.header80_image-list:not(.image-list-right)');
  const right = hero?.querySelector<HTMLElement>('.image-list-right');
  if (!trigger || !left || !right) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let target = 0;
  let frame = 0;
  const clamp = (value: number) => Math.max(0, Math.min(1, value));

  function render() {
    current += (target - current) * 0.1;
    if (Math.abs(target - current) < 0.0001) current = target;
    const mobile = window.innerWidth < 768;
    const progress = mobile ? clamp(current / 0.65) : current;
    left!.style.transform = `translate3d(0, ${-85 * progress}%, 0)`;
    right!.style.transform = `translate3d(0, ${-(mobile ? 85 : 60) * progress}%, 0)`;
    frame = current === target ? 0 : requestAnimationFrame(render);
  }

  function update() {
    if (motion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      left!.style.removeProperty('transform');
      right!.style.removeProperty('transform');
      return;
    }
    const rect = trigger!.getBoundingClientRect();
    target = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
    if (!frame) frame = requestAnimationFrame(render);
  }

  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
  motion.addEventListener('change', update);
  cleanup = () => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
    motion.removeEventListener('change', update);
    cancelAnimationFrame(frame);
  };
  update();
}

document.addEventListener('astro:page-load', connectHero);
document.addEventListener('astro:before-swap', () => cleanup?.());
