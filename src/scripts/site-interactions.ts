let insightFilteringInitialized = false;

function initializeInsightFiltering() {
  if (insightFilteringInitialized) return;
  insightFilteringInitialized = true;

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const filterLink = target.closest<HTMLAnchorElement>('[data-insight-filter]');
    if (!filterLink) return;
    const component = filterLink.closest<HTMLElement>('.blog_list-header_component');
    if (!component) return;

    event.preventDefault();
    const selectedCategory = filterLink.dataset.insightFilter || 'all';
    component.querySelectorAll<HTMLAnchorElement>('[data-insight-filter]').forEach((link) => {
      const selected = link === filterLink;
      if (selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      link.classList.toggle('w--current', selected && link.classList.contains('category-filter-link'));
      link.classList.toggle('current', selected && link.classList.contains('category-filter-link-4'));
    });

    const resultsList = component.querySelector<HTMLElement>('.blog_list-header_list-wrapper');
    resultsList?.querySelectorAll<HTMLElement>('[data-insight-card]').forEach((card) => {
      card.hidden = selectedCategory !== 'all' && card.dataset.insightCategory !== selectedCategory;
    });
    if (resultsList) {
      const cards = [...resultsList.querySelectorAll<HTMLElement>('[data-insight-card]')];
      resultsList.hidden = cards.length > 0 && cards.every((card) => card.hidden);
    }
  }, {capture: true});
}

function initializeNavigation() {
  initializeInsightFiltering();
  document.querySelectorAll<HTMLElement>('.w-background-video[data-video-urls]').forEach((container) => {
    const video = container.querySelector<HTMLVideoElement>('video');
    if (!video || video.querySelector('source')) return;
    const poster = container.dataset.posterUrl;
    if (poster) video.poster = poster;
    (container.dataset.videoUrls ?? '').split(',').filter(Boolean).forEach((url) => {
      const source = document.createElement('source');
      source.src = url;
      source.type = url.endsWith('.webm') ? 'video/webm' : 'video/mp4';
      video.append(source);
    });
  });

  document.querySelectorAll<HTMLElement>('.w-nav').forEach((nav, index) => {
    const button = nav.querySelector<HTMLElement>('.w-nav-button');
    const menu = nav.querySelector<HTMLElement>('.w-nav-menu');
    if (!button || !menu) return;
    if (nav.dataset.siteInteractionsReady === 'true') return;
    nav.dataset.siteInteractionsReady = 'true';
    if (!menu.id) menu.id = `site-menu-${index + 1}`;
    button.setAttribute('role', 'button');
    button.setAttribute('tabindex', '0');
    button.setAttribute('aria-label', 'Toggle navigation menu');
    button.setAttribute('aria-controls', menu.id);
    button.setAttribute('aria-expanded', 'false');
    menu.removeAttribute('data-nav-menu-open');
    const mobileBreakpoint = window.matchMedia('(max-width: 991px)');
    menu.inert = mobileBreakpoint.matches;
    let closeTimer: number | undefined;
    const syncResponsiveState = () => {
      if (mobileBreakpoint.matches) {
        menu.inert = !button.classList.contains('w--open');
        return;
      }
      if (closeTimer !== undefined) window.clearTimeout(closeTimer);
      button.classList.remove('w--open');
      button.setAttribute('aria-expanded', 'false');
      menu.classList.remove('w--open', 'is-closing');
      menu.removeAttribute('data-nav-menu-open');
      menu.inert = false;
    };
    mobileBreakpoint.addEventListener('change', syncResponsiveState);
    const finishClose = () => {
      if (!menu.classList.contains('is-closing')) return;
      menu.removeAttribute('data-nav-menu-open');
      menu.classList.remove('is-closing');
    };
    const open = () => {
      if (!mobileBreakpoint.matches) return;
      if (closeTimer !== undefined) window.clearTimeout(closeTimer);
      menu.classList.remove('is-closing');
      menu.inert = false;
      menu.setAttribute('data-nav-menu-open', '');
      menu.classList.add('w--open');
      button.classList.add('w--open');
      button.setAttribute('aria-expanded', 'true');
    };
    const close = () => {
      if (!mobileBreakpoint.matches) return;
      if (!menu.hasAttribute('data-nav-menu-open') || menu.classList.contains('is-closing')) return;
      button.classList.remove('w--open');
      menu.classList.remove('w--open');
      button.setAttribute('aria-expanded', 'false');
      menu.classList.add('is-closing');
      menu.inert = true;
      closeTimer = window.setTimeout(finishClose, 650);
    };
    const toggle = () => button.classList.contains('w--open') ? close() : open();
    menu.addEventListener('animationend', (event) => {
      if (event.target === menu && menu.classList.contains('is-closing') && (event as AnimationEvent).animationName === 'mobile-menu-close') finishClose();
    });
    button.addEventListener('click', toggle);
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
      if (event.key === 'Escape') close();
    });
    menu.addEventListener('click', (event) => {
      if ((event.target as HTMLElement).closest('a') && !event.defaultPrevented) {
        window.setTimeout(close, 0);
      }
    });
  });

  document.querySelectorAll<HTMLElement>('.w-dropdown').forEach((dropdown) => {
    const toggle = dropdown.querySelector<HTMLElement>('.w-dropdown-toggle');
    if (!toggle || dropdown.dataset.siteInteractionsReady === 'true') return;
    dropdown.dataset.siteInteractionsReady = 'true';
    toggle.setAttribute('aria-haspopup', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    const open = () => {
      const state = dropdown.classList.toggle('w--open');
      toggle.classList.toggle('w--open', state);
      toggle.setAttribute('aria-expanded', String(state));
      dropdown.querySelector('.w-dropdown-list')?.classList.toggle('w--open', state);
    };
    toggle.addEventListener('click', (event) => { event.preventDefault(); open(); });
    toggle.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
      if (event.key === 'Escape') { dropdown.classList.remove('w--open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target as Node)) {
        dropdown.classList.remove('w--open');
        toggle.classList.remove('w--open');
        toggle.setAttribute('aria-expanded', 'false');
        dropdown.querySelector('.w-dropdown-list')?.classList.remove('w--open');
      }
    });
  });

  document.querySelectorAll<HTMLElement>('.home_faq_question, .faq_question, .industry_faq_question, .pricing_faq_question').forEach((question, index) => {
    if (question.dataset.siteInteractionsReady === 'true') return;
    question.dataset.siteInteractionsReady = 'true';
    question.setAttribute('role', 'button');
    question.setAttribute('tabindex', '0');
    question.setAttribute('aria-expanded', 'false');
    const accordion = question.closest<HTMLElement>('.home_faq_accordion, .faq_accordion, .industry_faq_accordion, .pricing_faq_accordion');
    const answerClass = [...question.classList].find((className) => className.endsWith('_question'))?.replace(/_question$/, '_answer');
    const initialAnswer = answerClass ? accordion?.querySelector<HTMLElement>(`.${answerClass}`) : undefined;
    if (initialAnswer && !initialAnswer.id) initialAnswer.id = `faq-answer-${index + 1}`;
    if (initialAnswer) question.setAttribute('aria-controls', initialAnswer.id);
    if (initialAnswer) {
      initialAnswer.hidden = true;
      initialAnswer.style.removeProperty('height');
      initialAnswer.style.removeProperty('opacity');
    }
    const toggle = () => {
      const answer = answerClass ? accordion?.querySelector<HTMLElement>(`.${answerClass}`) : undefined;
      const expanded = question.getAttribute('aria-expanded') !== 'true';
      question.setAttribute('aria-expanded', String(expanded));
      if (!answer) return;

      const currentHeight = answer.hidden ? 0 : answer.getBoundingClientRect().height;
      const currentOpacity = answer.hidden ? 0 : Number.parseFloat(window.getComputedStyle(answer).opacity) || 1;
      answer.getAnimations().forEach((animation) => animation.cancel());
      answer.hidden = false;
      answer.style.removeProperty('height');
      answer.style.removeProperty('opacity');

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        answer.hidden = !expanded;
        return;
      }

      const targetHeight = expanded ? answer.scrollHeight : 0;
      const animation = answer.animate(
        [
          {height: `${currentHeight}px`, opacity: currentOpacity},
          {height: `${targetHeight}px`, opacity: expanded ? 1 : 0},
        ],
        {duration: 240, easing: 'cubic-bezier(.22, .61, .36, 1)'},
      );
      animation.onfinish = () => {
        if ((question.getAttribute('aria-expanded') === 'true') !== expanded) return;
        answer.hidden = !expanded;
        answer.style.removeProperty('height');
        answer.style.removeProperty('opacity');
      };
    };
    question.addEventListener('click', toggle);
    question.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeNavigation, {once: true});
} else {
  initializeNavigation();
}
document.addEventListener('astro:page-load', initializeNavigation);
