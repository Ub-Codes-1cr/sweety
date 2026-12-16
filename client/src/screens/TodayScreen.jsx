import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, setToken, getToken } from '../api.js';
import ProfileMenu from '../components/ProfileMenu.jsx';

export default function TodayScreen() {
  const rootRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!getToken()) {
      navigate('/');
      return;
    }
    const links = root.querySelectorAll('a[href]');
    links.forEach((a) => {
      const href = a.getAttribute('href');
      if (href && (href.includes('today') || href.includes('reports') || href.includes('schedule'))) {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          if (href.includes('reports')) navigate('/reports');
          else if (href.includes('schedule')) navigate('/schedule');
          else navigate('/today');
        });
      }
    });
  }, [navigate]);

  useEffect(() => {
    if (!getToken()) return;
    apiFetch('/api/readings').catch(() => {});
  }, []);

  return (
    <div ref={rootRef}>
      <ProfileMenu />
      <div className="min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">

    {/* Shared App Shell Header */}
    <header className="w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
      <div className="w-full max-w-5xl mx-auto px-lg md:px-xl py-md flex flex-wrap items-center justify-between gap-md">
        <a href="../welcome/SweetyWelcome.html" aria-label="Sweety home" className="inline-flex items-center gap-sm min-h-2xl pr-md rounded-md text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
          <span className="inline-flex items-center justify-center w-xl h-xl rounded-md bg-light-primary-container text-light-primary" aria-hidden="true">
            <svg className="w-md h-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3.5c-3.5 4.2-6 7.4-6 10.5a6 6 0 0 0 12 0c0-3.1-2.5-6.3-6-10.5Z"></path>
            </svg>
          </span>
          <span className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Sweety</span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-xs">
          <a href="DailyDashboard.html" aria-current="page" className="inline-flex items-center justify-center min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" data-design-text-token="label-md">Today</a>
          <a href="../reports/ReportsTrends.html" className="inline-flex items-center justify-center min-h-2xl px-md rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" data-design-text-token="label-md">Reports</a>
          <a href="../settings/SchedulePrivacy.html" className="inline-flex items-center justify-center min-h-2xl px-md rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" data-design-text-token="label-md">Schedule</a>
        </nav>

        <div className="flex items-center gap-sm">
          <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">
            <span className="w-2 h-2 rounded-full bg-teal-accent" aria-hidden="true"></span>
            Founding Member
          </span>
        </div>
      </div>
    </header>

    <main className="flex-1 w-full max-w-5xl mx-auto px-lg md:px-xl py-xl md:py-2xl flex flex-col gap-2xl">

      {/* Page Header & Quick Log Action */}
      <section className="flex flex-wrap items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
            Wednesday, Dec 16
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
            3 of 4 daily slots logged · Target range 70–140 mg/dL
          </p>
        </div>

        {/* COMPONENT: button-with-icon */}
        <button id="open-log-btn" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm rounded-md bg-light-primary text-light-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:scale-[1.02] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
          <svg className="w-md h-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14"></path>
          </svg>
          <span className="font-label text-label-lg" data-design-text-token="label-lg">Log Reading</span>
        </button>
      </section>

      {/* Today's Summary Metrics */}
      <section aria-label="Today&#39;s summary" className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
        <article className="h-full flex flex-col justify-between gap-sm p-xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">Today&#39;s Average</span>
          <div className="flex items-baseline gap-sm">
            <span id="today-avg" className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">108</span>
            <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">mg/dL</span>
          </div>
          <span className="inline-flex items-center gap-xs font-label text-label-sm text-light-primary" data-design-text-token="label-sm">
            Within target range
          </span>
        </article>

        <article className="h-full flex flex-col justify-between gap-sm p-xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">Daily Cap Progress</span>
          <div className="flex items-baseline gap-sm">
            <span id="slots-count" className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">3 / 4</span>
            <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">slots</span>
          </div>
          <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Next: After Dinner (9:00 PM)</span>
        </article>

        <article className="h-full flex items-center justify-between gap-md p-xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">Target Range</span>
            <span className="font-headline text-title-lg text-light-on-surface tabular-nums" data-design-text-token="title-lg">70 – 140</span>
            <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">100% in range today</span>
          </div>
          <img src="/img/b64-1.png" alt="Target range indicator" className="w-3xl h-3xl rounded-md object-cover shrink-0" />
        </article>
      </section>

      {/* 4 Daily Slots Grid */}
      <section aria-labelledby="slots-heading" className="flex flex-col gap-lg">
        <h2 id="slots-heading" className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">
          4 Daily Slots
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          {/* Slot 1: Morning */}
          <article className="h-full flex flex-col justify-between gap-md p-lg rounded-lg bg-light-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
            <div className="flex items-center justify-between gap-sm">
              <img src="/img/lh3-4.png" alt="Morning slot" className="w-2xl h-2xl rounded-md object-cover" />
              <span className="px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm" data-design-text-token="label-sm">In range</span>
            </div>
            <div className="flex flex-col gap-xs">
              <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">Morning</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums" data-design-text-token="body-sm">7:32 AM · Fasting</p>
            </div>
            <div className="flex items-baseline gap-xs pt-xs border-t border-light-outline-variant">
              <span className="font-headline text-headline-lg-mobile text-light-on-surface tabular-nums" data-design-text-token="headline-lg-mobile">94</span>
              <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">mg/dL</span>
            </div>
          </article>

          {/* Slot 2: After Breakfast */}
          <article className="h-full flex flex-col justify-between gap-md p-lg rounded-lg bg-light-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
            <div className="flex items-center justify-between gap-sm">
              <img src="/img/lh3-5.png" alt="After Breakfast slot" className="w-2xl h-2xl rounded-md object-cover" />
              <span className="px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm" data-design-text-token="label-sm">In range</span>
            </div>
            <div className="flex flex-col gap-xs">
              <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">After Breakfast</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums" data-design-text-token="body-sm">10:15 AM · 2h post-meal</p>
            </div>
            <div className="flex items-baseline gap-xs pt-xs border-t border-light-outline-variant">
              <span className="font-headline text-headline-lg-mobile text-light-on-surface tabular-nums" data-design-text-token="headline-lg-mobile">122</span>
              <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">mg/dL</span>
            </div>
          </article>

          {/* Slot 3: After Lunch */}
          <article className="h-full flex flex-col justify-between gap-md p-lg rounded-lg bg-light-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
            <div className="flex items-center justify-between gap-sm">
              <img src="/img/lh3-6.png" alt="After Lunch slot" className="w-2xl h-2xl rounded-md object-cover" />
              <span className="px-sm py-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm" data-design-text-token="label-sm">In range</span>
            </div>
            <div className="flex flex-col gap-xs">
              <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">After Lunch</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums" data-design-text-token="body-sm">2:28 PM · 2h post-meal</p>
            </div>
            <div className="flex items-baseline gap-xs pt-xs border-t border-light-outline-variant">
              <span className="font-headline text-headline-lg-mobile text-light-on-surface tabular-nums" data-design-text-token="headline-lg-mobile">108</span>
              <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">mg/dL</span>
            </div>
          </article>

          {/* Slot 4: After Dinner (Pending) */}
          <article id="dinner-slot-card" className="h-full flex flex-col justify-between gap-md p-lg rounded-lg bg-light-surface-container-low">
            <div className="flex items-center justify-between gap-sm">
              <img src="/img/lh3-7.png" alt="After Dinner slot" className="w-2xl h-2xl rounded-md object-cover" />
              <span id="dinner-badge" className="px-sm py-xs rounded-full bg-light-surface-container-lowest text-light-on-surface-variant font-label text-label-sm" data-design-text-token="label-sm">Scheduled</span>
            </div>
            <div className="flex flex-col gap-xs">
              <h3 className="font-headline text-title-md text-light-on-surface" data-design-text-token="title-md">After Dinner</h3>
              <p id="dinner-meta" className="font-body text-body-sm text-light-on-surface-variant tabular-nums" data-design-text-token="body-sm">Reminder at 9:00 PM</p>
            </div>
            <div id="dinner-action-wrap" className="pt-xs border-t border-light-outline-variant">
              <button id="log-dinner-btn" type="button" className="inline-flex items-center justify-center min-h-2xl w-full px-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-primary-container font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" data-design-text-token="label-md">
                Log After Dinner
              </button>
            </div>
          </article>
        </div>
      </section>

    </main>

    {/* Shared App Shell Footer */}
    <footer className="w-full max-w-5xl mx-auto px-lg md:px-xl py-lg border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-md">
      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
        Sweety · End-to-end encrypted metabolic log
      </p>
      <a href="../reports/ReportsTrends.html" className="font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm" data-design-text-token="label-md">
        View MTD Report &amp; CSV Export
      </a>
    </footer>

  </div>

  {/* 5-Second Quick Log Modal */}
  <dialog id="log-modal" aria-labelledby="log-modal-title" className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-xl text-light-on-surface shadow-xl backdrop:bg-light-on-surface/40">
    <header className="flex items-start justify-between gap-md mb-lg">
      <div>
        <h2 id="log-modal-title" className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Log Glucose Reading</h2>
        <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Takes 5 seconds. Encrypted before leaving your device.</p>
      </div>
      <button id="close-log-modal" type="button" aria-label="Close dialog" className="inline-flex items-center justify-center min-h-2xl min-w-2xl rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
        <svg className="w-lg h-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"></path></svg>
      </button>
    </header>
    <form id="log-form" className="flex flex-col gap-md">
      <div className="flex flex-col gap-xs">
        <label htmlFor="slot-select" className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Daily Slot</label>
        <select id="slot-select" className="min-h-2xl w-full rounded-md border-light-outline-variant bg-light-surface text-light-on-surface focus:border-light-primary focus:ring-light-primary">
          <option value="After Dinner">After Dinner</option>
          <option value="Morning">Morning</option>
          <option value="After Breakfast">After Breakfast</option>
          <option value="After Lunch">After Lunch</option>
        </select>
      </div>
      <div className="flex flex-col gap-xs">
        <label htmlFor="glucose-input" className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Blood Glucose (mg/dL)</label>
        <input id="glucose-input" type="number" min="40" max="400" value="116" required className="min-h-2xl w-full rounded-md border-light-outline-variant bg-light-surface text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
      </div>
      <button type="submit" className="inline-flex items-center justify-center min-h-2xl w-full px-lg py-sm rounded-md bg-light-primary text-light-on-primary shadow-sm hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
        <span className="font-label text-label-lg" data-design-text-token="label-lg">Save Reading</span>
      </button>
    </form>
  </dialog>
    </div>
  );
}
