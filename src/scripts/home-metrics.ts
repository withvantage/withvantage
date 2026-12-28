let disconnectMetrics: (() => void) | undefined;

function connectMetrics() {
  disconnectMetrics?.();
  if (typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const counters = new Map<Element, () => void>();
  const frames = new Set<number>();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      counters.get(entry.target)?.();
    }
  }, {threshold: 0.4});

  for (const element of document.querySelectorAll<HTMLElement>('.section_home_layout-1 .home_layout-1_number')) {
    const display = element.querySelector<HTMLElement>(':scope > span') ?? element;
    const finalText = display.textContent?.trim() ?? '';
    const match = finalText.match(/^([^\d]*)(\d+(?:,\d{3})*(?:\.\d+)?)([^\d]*)$/);
    if (!match) continue;

    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replaceAll(',', ''));
    const decimals = digits.split('.')[1]?.length ?? 0;
    const format = new Intl.NumberFormat('en', {
      useGrouping: digits.includes(','),
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

    counters.set(element, () => {
      const start = performance.now();
      let frame: number;
      function tick(now: number) {
        frames.delete(frame);
        const progress = Math.min(1, (now - start) / 1100);
        const eased = 1 - (1 - progress) ** 3;
        display.textContent = progress === 1 ? finalText : prefix + format.format(target * eased) + suffix;
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
          frames.add(frame);
        }
      }
      frame = requestAnimationFrame(tick);
      frames.add(frame);
    });
    observer.observe(element);
  }

  disconnectMetrics = () => {
    observer.disconnect();
    for (const frame of frames) cancelAnimationFrame(frame);
    frames.clear();
  };
}

document.addEventListener('astro:page-load', connectMetrics);
document.addEventListener('astro:before-swap', () => disconnectMetrics?.());
