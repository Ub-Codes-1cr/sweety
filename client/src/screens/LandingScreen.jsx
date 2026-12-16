import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, setToken, getToken } from '../api.js';

export default function LandingScreen() {
  const rootRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const modal = root.querySelector('#auth-modal');
    const openBtns = root.querySelectorAll('[data-open-auth]');
    const closeBtns = root.querySelectorAll('#auth-modal-close, [data-close-auth], [data-modal-close]');
    const loginTab = root.querySelector('[data-auth-tab="login"]');
    const regTab = root.querySelector('[data-auth-tab="register"], [data-auth-tab="signup"]');
    const loginForm = root.querySelector('[data-auth-form="login"], #login-form, form');
    const regForm = root.querySelector('[data-auth-form="register"], #register-form');
    let currentMode = 'login';

    function openModal(mode) {
      currentMode = mode === 'signup' || mode === 'register' ? 'register' : 'login';
      if (modal && typeof modal.showModal === 'function' && !modal.open) {
        modal.showModal();
      }
      if (currentMode === 'register' && regTab) regTab.click();
      if (currentMode === 'login' && loginTab) loginTab.click();
    }

    function closeModal() {
      if (modal && typeof modal.close === 'function' && modal.open) {
        modal.close();
      }
    }

    openBtns.forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.getAttribute('data-open-auth')));
    });
    closeBtns.forEach((btn) => btn.addEventListener('click', closeModal));

    const loginBtn = root.querySelector('#auth-login-btn');
    if (loginBtn && loginForm) {
      loginBtn.addEventListener('click', async () => {
        const email = loginForm.querySelector('input[type="email"]')?.value?.trim() || '';
        const password = loginForm.querySelector('input[type="password"]')?.value || '';
        const errEl = loginForm.querySelector('[data-auth-error], .text-light-error');
        if (errEl) errEl.textContent = '';
        try {
          const data = await apiFetch('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
          });
          setToken(data.token);
          closeModal();
          navigate('/today');
        } catch (err) {
          if (errEl) errEl.textContent = err.message;
        }
      });
    }

    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]')?.value?.trim() || '';
        const password = loginForm.querySelector('input[type="password"]')?.value || '';
        const errEl = loginForm.querySelector('[data-auth-error], .text-light-error');
        if (errEl) errEl.textContent = '';
        const endpoint = '/api/auth/register';
        const name = loginForm.querySelector('input[name="name"], input[type="text"]')?.value?.trim() || 'Sweety User';
        const payload = currentMode === 'register' ? { name, email, password } : { email, password };
        try {
          const data = await apiFetch(endpoint, {
            method: 'POST',
            body: JSON.stringify(payload),
          });
          setToken(data.token);
          closeModal();
          navigate('/today');
        } catch (err) {
          if (errEl) errEl.textContent = err.message;
        }
      });
    }

    if (regForm && regForm !== loginForm) {
      regForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = regForm.querySelector('input[name="name"], input[type="text"]')?.value?.trim() || 'Sweety User';
        const email = regForm.querySelector('input[type="email"]')?.value?.trim() || '';
        const password = regForm.querySelector('input[type="password"]')?.value || '';
        const errEl = regForm.querySelector('[data-auth-error], .text-light-error');
        if (errEl) errEl.textContent = '';
        try {
          const data = await apiFetch('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password }),
          });
          setToken(data.token);
          navigate('/today');
        } catch (err) {
          if (errEl) errEl.textContent = err.message;
        }
      });
    }
  }, [navigate]);

  return (
    <div ref={rootRef}>
      <div className="min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">

    {/* Minimal Header */}
    <header className="w-full max-w-5xl mx-auto px-lg md:px-xl py-lg flex items-center justify-between">
      <a href="#top" aria-label="Sweety home" className="inline-flex items-center gap-sm min-h-2xl pr-md rounded-md text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
        <span className="inline-flex items-center justify-center w-xl h-xl rounded-md bg-light-primary-container text-light-primary" aria-hidden="true">
          <svg className="w-md h-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3.5c-3.5 4.2-6 7.4-6 10.5a6 6 0 0 0 12 0c0-3.1-2.5-6.3-6-10.5Z"></path>
          </svg>
        </span>
        <span className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Sweety</span>
      </a>

      {/* COMPONENT: button-tertiary */}
      <button data-component-id="button-tertiary" data-component-type="button" data-component-variant="tertiary" data-open-auth="login" type="button" className="inline-flex items-center justify-center min-h-2xl px-md py-sm rounded-md text-light-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
        <span className="font-label text-label-md" data-design-text-token="label-md">Log in</span>
      </button>
    </header>

    <main id="top" className="flex-1 w-full max-w-5xl mx-auto px-lg md:px-xl flex flex-col gap-3xl md:gap-4xl pb-3xl">

      {/* Hero Section */}
      <section aria-labelledby="hero-heading" className="pt-xl md:pt-3xl flex flex-col items-center text-center gap-lg">
        <div className="flex flex-col items-center gap-md max-w-2xl">
          {/* COMPONENT: typography-display */}
          <h1 id="hero-heading" data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Master your metabolic health.
          </h1>

          {/* COMPONENT: typography-body */}
          <p data-component-id="typography-body" data-component-type="typography" data-component-variant="body" data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-xl">
            Track, analyze, and understand your blood glucose with a calm, privacy-first daily rhythm.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-md pt-xs">
          {/* COMPONENT: button-primary */}
          <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" data-open-auth="signup" type="button" className="inline-flex items-center justify-center min-h-2xl px-xl py-sm rounded-md bg-light-primary text-light-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:scale-[1.02] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.99]">
            <span className="font-label text-label-lg" data-design-text-token="label-lg">Claim Early Access</span>
          </button>

          {/* COMPONENT: button-secondary */}
          <button data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" data-open-auth="login" type="button" className="inline-flex items-center justify-center min-h-2xl px-xl py-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-transform duration-state-change ease-state-change hover:scale-[1.02] hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.99]">
            <span className="font-label text-label-lg" data-design-text-token="label-lg">Log in</span>
          </button>
        </div>

        {/* Urgency Badge */}
        <div className="pt-sm">
          {/* COMPONENT: badge-status */}
          <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" className="inline-flex items-center gap-sm px-md py-sm rounded-full bg-light-primary-container text-light-on-primary-container">
            <span className="w-2 h-2 rounded-full bg-light-primary shrink-0" aria-hidden="true"></span>
            <span className="font-label text-label-md" data-design-text-token="label-md">First 10 Founding Members get free forever access.</span>
          </span>
        </div>

        {/* Hero Visual Showcase */}
        <div className="w-full max-w-3xl pt-lg">
          <div className="p-sm md:p-md rounded-xl bg-light-surface-container-lowest shadow-[0_8px_30px_-4px_rgba(17,24,39,0.06)]">
            <img src="/img/b64-0.png" alt="Minimalist frosted glass glucose trend card showing a calm metabolic wave" className="w-full h-64 md:h-80 object-cover rounded-lg" />
          </div>
        </div>
      </section>

      {/* Features Grid (2x2 on desktop, stacked on mobile) */}
      <section aria-label="Core features" className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-lg">

        {/* Feature 1: Smart Scheduling */}
        {/* COMPONENT: card-elevated */}
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="reveal-card is-visible h-full flex flex-col gap-md p-xl md:p-2xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <img src="/img/lh3-0.png" alt="Frosted glass clock face representing gentle 4-slot daily scheduling" className="w-full h-44 object-cover rounded-md" />
          <div className="flex items-center gap-sm pt-xs">
            <div className="inline-flex items-center justify-center w-xl h-xl rounded-md bg-light-surface-container-lowest text-teal-accent shadow-sm shrink-0">
              <svg className="w-md h-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 7v5l3 2"></path>
              </svg>
            </div>
            <h2 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Smart Scheduling</h2>
          </div>
          <div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              4 daily slots. Gentle reminders. Never miss a reading.
            </p>
          </div>
        </article>

        {/* Feature 2: Instant Reports */}
        {/* COMPONENT: card-elevated */}
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" style={{ "transitionDelay": "100ms" }} className="reveal-card is-visible h-full flex flex-col gap-md p-xl md:p-2xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <img src="/img/lh3-1.png" alt="Translucent glass bar chart showing daily and month-to-date glucose averages" className="w-full h-44 object-cover rounded-md" />
          <div className="flex items-center gap-sm pt-xs">
            <div className="inline-flex items-center justify-center w-xl h-xl rounded-md bg-light-surface-container-lowest text-teal-accent shadow-sm shrink-0">
              <svg className="w-md h-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 19h16"></path>
                <path d="M7 15v-4"></path>
                <path d="M12 15V7"></path>
                <path d="M17 15v-6"></path>
              </svg>
            </div>
            <h2 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Instant Reports</h2>
          </div>
          <div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Daily, monthly, and MTD averages calculated instantly.
            </p>
          </div>
        </article>

        {/* Feature 3: Privacy First */}
        {/* COMPONENT: card-elevated */}
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" style={{ "transitionDelay": "200ms" }} className="reveal-card is-visible h-full flex flex-col gap-md p-xl md:p-2xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <img src="/img/lh3-2.png" alt="Frosted glass security shield representing end-to-end encrypted health data" className="w-full h-44 object-cover rounded-md" />
          <div className="flex items-center gap-sm pt-xs">
            <div className="inline-flex items-center justify-center w-xl h-xl rounded-md bg-light-surface-container-lowest text-teal-accent shadow-sm shrink-0">
              <svg className="w-md h-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3Z"></path>
                <path d="M9.5 12.2l1.8 1.8 3.2-3.6"></path>
              </svg>
            </div>
            <h2 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Privacy First</h2>
          </div>
          <div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Your health data is encrypted and yours alone.
            </p>
          </div>
        </article>

        {/* Feature 4: Built for Daily Clarity */}
        {/* COMPONENT: card-elevated */}
        <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" style={{ "transitionDelay": "300ms" }} className="reveal-card is-visible h-full flex flex-col gap-md p-xl md:p-2xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <img src="/img/lh3-3.png" alt="Frosted glass document card with teal checkmark for 5-second logging and CSV export" className="w-full h-44 object-cover rounded-md" />
          <div className="flex items-center gap-sm pt-xs">
            <div className="inline-flex items-center justify-center w-xl h-xl rounded-md bg-light-surface-container-lowest text-teal-accent shadow-sm shrink-0">
              <svg className="w-md h-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M8.5 12.5l2.3 2.3 4.7-5.1"></path>
              </svg>
            </div>
            <h2 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Built for Daily Clarity</h2>
          </div>
          <div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Log in 5 seconds, export CSVs for your doctor anytime.
            </p>
          </div>
        </article>

      </section>

      {/* Daily Rhythm & Core Capabilities Visual Strip */}
      <section aria-labelledby="rhythm-heading" className="flex flex-col gap-lg">
        <div className="flex flex-col items-center text-center gap-xs">
          <h2 id="rhythm-heading" className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
            Built around your 4 daily moments.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-xl text-pretty" data-design-text-token="body-md">
            Structured slots keep tracking effortless while target ranges, CSV exports, and encryption work quietly in the background.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-md items-stretch">
          <div className="h-full flex flex-col items-center text-center gap-sm p-sm md:p-md rounded-lg bg-light-surface-container-low">
            <img src="/img/lh3-4.png" alt="Morning fasting slot" className="w-2xl h-2xl rounded-md object-cover" />
            <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">Morning</span>
          </div>
          <div className="h-full flex flex-col items-center text-center gap-sm p-sm md:p-md rounded-lg bg-light-surface-container-low">
            <img src="/img/lh3-5.png" alt="After Breakfast slot" className="w-2xl h-2xl rounded-md object-cover" />
            <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">After Breakfast</span>
          </div>
          <div className="h-full flex flex-col items-center text-center gap-sm p-sm md:p-md rounded-lg bg-light-surface-container-low">
            <img src="/img/lh3-6.png" alt="After Lunch slot" className="w-2xl h-2xl rounded-md object-cover" />
            <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">After Lunch</span>
          </div>
          <div className="h-full flex flex-col items-center text-center gap-sm p-sm md:p-md rounded-lg bg-light-surface-container-low">
            <img src="/img/lh3-7.png" alt="After Dinner slot" className="w-2xl h-2xl rounded-md object-cover" />
            <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">After Dinner</span>
          </div>
          <div className="h-full flex flex-col items-center text-center gap-sm p-sm md:p-md rounded-lg bg-light-surface-container-low">
            <img src="/img/lh3-8.png" alt="Target Range monitoring" className="w-2xl h-2xl rounded-md object-cover" />
            <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">Target Range</span>
          </div>
          <div className="h-full flex flex-col items-center text-center gap-sm p-sm md:p-md rounded-lg bg-light-surface-container-low">
            <img src="/img/lh3-9.png" alt="Doctor-ready CSV Export" className="w-2xl h-2xl rounded-md object-cover" />
            <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">CSV Export</span>
          </div>
          <div className="h-full flex flex-col items-center text-center gap-sm p-sm md:p-md rounded-lg bg-light-surface-container-low">
            <img src="/img/lh3-10.png" alt="Private &amp; Encrypted vault" className="w-2xl h-2xl rounded-md object-cover" />
            <span className="font-label text-label-sm text-light-on-surface" data-design-text-token="label-sm">Encrypted</span>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section aria-labelledby="cta-heading">
        {/* COMPONENT: card-action */}
        <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="flex flex-col items-center text-center gap-lg p-xl md:p-3xl rounded-xl bg-light-surface-container-low">
          <header className="flex flex-col items-center gap-sm max-w-xl">
            <h2 id="cta-heading" className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
              Be one of the first 10 people on Sweety.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Free forever for founding members — includes unlimited daily logs, instant MTD &amp; monthly reports, and CSV export.
            </p>
          </header>

          <footer className="flex flex-col items-center gap-md">
            <button data-open-auth="signup" type="button" className="inline-flex items-center justify-center min-h-2xl px-xl py-sm rounded-md bg-light-primary text-light-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:scale-[1.02] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:scale-[0.99]">
              <span className="font-label text-label-lg" data-design-text-token="label-lg">Create Free Account</span>
            </button>
            <p className="font-body text-body-sm text-light-on-surface-variant flex items-center justify-center gap-xs" data-design-text-token="body-sm">
              <svg className="w-md h-md text-teal-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="11" width="14" height="9" rx="2"></rect>
                <path d="M8 11V8a4 4 0 0 1 8 0v3"></path>
              </svg>
              <span>No credit card required. Your data is end-to-end encrypted.</span>
            </p>
          </footer>
        </article>
      </section>

    </main>

    {/* Clean Footer with Capability Pills */}
    <footer className="w-full max-w-5xl mx-auto px-lg md:px-xl py-2xl border-t border-light-outline-variant flex flex-col items-center gap-lg text-center">
      <ul aria-label="Included capabilities" className="flex flex-wrap items-center justify-center gap-sm max-w-3xl">
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">Glucose Tracking</span></li>
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">Private &amp; Encrypted</span></li>
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">Morning</span></li>
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">After Breakfast</span></li>
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">After Lunch</span></li>
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">After Dinner</span></li>
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">Target Range</span></li>
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">Daily Cap</span></li>
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">MTD Report</span></li>
        <li><span className="inline-flex items-center px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">CSV Export</span></li>
      </ul>
      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
        Sweety · Designed with Apple HIG principles
      </p>
    </footer>

  </div>

  {/* Frictionless Onboarding / Login Modal */}
  {/* COMPONENT: modal-standard */}
  <dialog id="auth-modal" data-component-id="modal-standard" data-component-type="modal" data-component-variant="standard" aria-labelledby="auth-modal-title" aria-describedby="auth-modal-desc" className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-xl text-light-on-surface shadow-xl backdrop:bg-light-on-surface/40">
    <header className="flex items-start justify-between gap-md mb-lg">
      <div className="flex flex-col gap-xs">
        <h2 id="auth-modal-title" className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">
          Claim your founding spot
        </h2>
        <p id="auth-modal-desc" className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
          Free forever for the first 10 members.
        </p>
      </div>
      <button id="auth-modal-close" type="button" aria-label="Close dialog" className="inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-full text-light-on-surface-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
        <svg className="w-lg h-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 6L6 18M6 6l12 12"></path>
        </svg>
      </button>
    </header>

    <form id="auth-form" className="flex flex-col gap-md">
      <div className="rounded-md bg-light-primary-container px-md py-sm text-body-sm text-light-on-primary-container">
        <strong>Test credentials:</strong> <code>live@sweety.app</code> / <code>test1234</code>
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="auth-email" className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Email address</label>
        <input id="auth-email" type="email" required autocomplete="email" placeholder="you@example.com" className="min-h-2xl w-full rounded-md border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-light-primary" />
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="auth-password" className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Password</label>
        <input id="auth-password" type="password" required autocomplete="current-password" placeholder="At least 8 characters" className="min-h-2xl w-full rounded-md border-light-outline-variant bg-light-surface text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-light-primary" />
      </div>

      <p data-auth-error="" className="font-body text-body-sm text-light-error"></p>

      <button id="auth-login-btn" type="button" className="inline-flex items-center justify-center min-h-2xl w-full px-lg py-sm mt-xs rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface shadow-sm transition-transform duration-state-change ease-state-change hover:scale-[1.01] hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
        <span className="font-label text-label-lg" data-design-text-token="label-lg">Log in</span>
      </button>

      <button id="auth-submit-btn" type="submit" className="inline-flex items-center justify-center min-h-2xl w-full px-lg py-sm mt-xs rounded-md bg-light-primary text-light-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:scale-[1.01] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
        <span className="font-label text-label-lg" data-design-text-token="label-lg">Create Free Account</span>
      </button>

      <p className="font-body text-body-sm text-light-on-surface-variant text-center" data-design-text-token="body-sm">
        No credit card required. Your data is end-to-end encrypted.
      </p>
    </form>

    <div id="auth-success" hidden className="flex flex-col items-center text-center gap-md py-md">
      <div className="inline-flex items-center justify-center w-2xl h-2xl rounded-full bg-light-primary-container text-light-primary">
        <svg className="w-lg h-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8.5 12.5l2.3 2.3 4.7-5.1"></path>
        </svg>
      </div>
      <p id="auth-success-msg" className="font-body text-body-md text-light-on-surface" data-design-text-token="body-md">
        You are on the list. Check your inbox to finish setting up your encrypted Sweety space.
      </p>
      <button id="auth-done-btn" type="button" className="inline-flex items-center justify-center min-h-2xl px-xl py-sm rounded-md bg-light-primary text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
        <span className="font-label text-label-lg" data-design-text-token="label-lg">Done</span>
      </button>
    </div>
  </dialog>
    </div>
  );
}
