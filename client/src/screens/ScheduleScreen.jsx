import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, setToken, getToken } from '../api.js';
import ProfileMenu from '../components/ProfileMenu.jsx';

export default function ScheduleScreen() {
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
    const root = rootRef.current;
    if (!root) return;
    const saved = JSON.parse(localStorage.getItem('sweety_schedule_prefs') || '{}');
    const inputs = root.querySelectorAll('input[type="checkbox"], input[type="time"], select');
    inputs.forEach((el, idx) => {
      const key = el.id || el.name || ('pref_' + idx);
      if (saved[key] !== undefined) {
        if (el.type === 'checkbox') el.checked = Boolean(saved[key]);
        else el.value = saved[key];
      }
      el.addEventListener('change', () => {
        const next = JSON.parse(localStorage.getItem('sweety_schedule_prefs') || '{}');
        next[key] = el.type === 'checkbox' ? el.checked : el.value;
        localStorage.setItem('sweety_schedule_prefs', JSON.stringify(next));
      });
    });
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
          <a href="../dashboard/DailyDashboard.html" className="inline-flex items-center justify-center min-h-2xl px-md rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" data-design-text-token="label-md">Today</a>
          <a href="../reports/ReportsTrends.html" className="inline-flex items-center justify-center min-h-2xl px-md rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" data-design-text-token="label-md">Reports</a>
          <a href="SchedulePrivacy.html" aria-current="page" className="inline-flex items-center justify-center min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" data-design-text-token="label-md">Schedule</a>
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

      <section className="flex flex-col gap-xs">
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
          Schedule &amp; Privacy
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
          Configure gentle slot reminders, personal target range, and encryption controls.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg items-stretch">

        {/* Smart Scheduling Card */}
        <section aria-labelledby="reminders-heading" className="h-full flex flex-col gap-lg p-xl rounded-lg bg-light-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <div className="flex items-center gap-md">
            <img src="/img/b64-3.png" alt="Smart scheduling" className="w-3xl h-3xl rounded-md object-cover shrink-0" />
            <div>
              <h2 id="reminders-heading" className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Smart Scheduling</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">4 gentle daily reminders</p>
            </div>
          </div>

          <div className="flex flex-col gap-md">
            <label className="flex items-center justify-between gap-md p-md rounded-md bg-light-surface-container-low min-h-2xl">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Morning · 7:30 AM</span>
              <input type="checkbox" checked className="h-5 w-5 rounded border-light-outline-variant text-light-primary focus:ring-light-primary" />
            </label>
            <label className="flex items-center justify-between gap-md p-md rounded-md bg-light-surface-container-low min-h-2xl">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">After Breakfast · 10:00 AM</span>
              <input type="checkbox" checked className="h-5 w-5 rounded border-light-outline-variant text-light-primary focus:ring-light-primary" />
            </label>
            <label className="flex items-center justify-between gap-md p-md rounded-md bg-light-surface-container-low min-h-2xl">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">After Lunch · 2:30 PM</span>
              <input type="checkbox" checked className="h-5 w-5 rounded border-light-outline-variant text-light-primary focus:ring-light-primary" />
            </label>
            <label className="flex items-center justify-between gap-md p-md rounded-md bg-light-surface-container-low min-h-2xl">
              <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">After Dinner · 9:00 PM</span>
              <input type="checkbox" checked className="h-5 w-5 rounded border-light-outline-variant text-light-primary focus:ring-light-primary" />
            </label>
          </div>
        </section>

        {/* Target Range & Privacy Card */}
        <div className="flex flex-col gap-lg">
          <section aria-labelledby="range-heading" className="flex flex-col gap-md p-xl rounded-lg bg-light-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
            <div className="flex items-center gap-md">
              <img src="/img/lh3-8.png" alt="Target range" className="w-3xl h-3xl rounded-md object-cover shrink-0" />
              <div>
                <h2 id="range-heading" className="font-headline text-title-lg text-light-on-surface text-balance" data-design-text-token="title-lg">Target Range</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Customize your healthy bounds</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <label htmlFor="min-range" className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">Min (mg/dL)</label>
                <input id="min-range" type="number" value="70" className="min-h-2xl rounded-md border-light-outline-variant bg-light-surface text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="max-range" className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">Max (mg/dL)</label>
                <input id="max-range" type="number" value="140" className="min-h-2xl rounded-md border-light-outline-variant bg-light-surface text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
              </div>
            </div>
          </section>

          <section aria-labelledby="privacy-heading" className="flex flex-col gap-md p-xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
            <div className="flex items-center gap-md">
              <img src="/img/lh3-10.png" alt="Encrypted vault" className="w-3xl h-3xl rounded-md object-cover shrink-0" />
              <div>
                <h2 id="privacy-heading" className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Encrypted Vault</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Zero-knowledge storage enabled</p>
              </div>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">
              Your blood glucose readings are end-to-end encrypted. Only you can export or share them.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-md pt-xs">
              <button id="save-prefs-btn" type="button" className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md bg-light-primary text-light-on-primary shadow-sm hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
                <span className="font-label text-label-lg" data-design-text-token="label-lg">Save Preferences</span>
              </button>
              <span id="prefs-saved" hidden role="status" className="font-label text-label-md text-light-primary" data-design-text-token="label-md">Saved</span>
            </div>
          </section>
        </div>

      </div>

    </main>

    {/* Shared App Shell Footer */}
    <footer className="w-full max-w-5xl mx-auto px-lg md:px-xl py-lg border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-md">
      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
        Sweety · End-to-end encrypted metabolic log
      </p>
      <a href="../dashboard/DailyDashboard.html" className="font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm" data-design-text-token="label-md">
        Return to Today
      </a>
    </footer>

  </div>
    </div>
  );
}
