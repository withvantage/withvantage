const measurementId = 'G-S5M1CS57H1';
const preferenceKey = 'vantage-analytics-preference';
const disableKey = `ga-disable-${measurementId}`;
type Preference = 'allow' | 'deny';

const browser = window as Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [disableKey]?: boolean;
};

function readPreference(): Preference | undefined {
  try {
    const value = localStorage.getItem(preferenceKey);
    if (value === 'allow' || value === 'deny') return value;
  } catch {
    // The preference remains valid in memory if storage is unavailable.
  }
}

let preference = readPreference();
let started = false;

function enableAnalytics() {
  browser[disableKey] = false;
  if (started) return;
  started = true;

  const queue = browser.dataLayer ??= [];
  browser.gtag ??= function () {
    queue.push(arguments);
  };
  browser.gtag('js', new Date());
  browser.gtag('config', measurementId, {allow_google_signals: false, allow_ad_personalization_signals: false});

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);
}

export function trackAnalytics(eventName: 'book_call_click' | 'booking_completed') {
  if (preference === 'allow') browser.gtag?.('event', eventName);
}

function showPreferences(visible: boolean) {
  const panel = document.querySelector<HTMLElement>('[data-analytics-panel]');
  if (panel) panel.hidden = !visible;
}

function setPreference(value: Preference) {
  preference = value;
  try {
    localStorage.setItem(preferenceKey, value);
  } catch {
    // The current page and client navigation can still respect the choice.
  }

  if (value === 'allow') {
    enableAnalytics();
  } else {
    browser[disableKey] = true;
    for (const cookie of document.cookie.split(';')) {
      const key = cookie.split('=')[0].trim();
      if (key !== '_ga' && !key.startsWith('_ga_')) continue;
      document.cookie = `${key}=; Max-Age=0; Path=/`;
      document.cookie = `${key}=; Max-Age=0; Path=/; Domain=.withvantage.studio`;
    }
  }
  showPreferences(false);
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const control = target.closest<HTMLElement>('[data-analytics-choice], [data-analytics-settings]');
  if (control?.hasAttribute('data-analytics-settings')) {
    showPreferences(true);
    document.querySelector<HTMLElement>('[data-analytics-choice="deny"]')?.focus();
    return;
  }

  const choice = control?.dataset.analyticsChoice;
  if (choice === 'allow' || choice === 'deny') {
    setPreference(choice);
    return;
  }

  const link = target.closest<HTMLAnchorElement>('a[href]');
  if (!link) return;
  if (/\bbook\s+(?:a|your)\s+call\b/i.test(link.textContent ?? '') ||
      link.href.startsWith('https://cal.com/saros/30min')) {
    trackAnalytics('book_call_click');
  }
}, {capture: true});

function syncAnalytics() {
  showPreferences(preference === undefined);
  if (preference === 'allow') enableAnalytics();
}

syncAnalytics();
document.addEventListener('astro:page-load', syncAnalytics);
