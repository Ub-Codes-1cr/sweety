import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, setToken, getToken } from '../api.js';
import ProfileMenu from '../components/ProfileMenu.jsx';

export default function ReportsScreen() {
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
    const today = new Date().toISOString().slice(0, 10);
    apiFetch('/api/reports?type=daily&date=' + today).catch(() => {});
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
          <a href="ReportsTrends.html" aria-current="page" className="inline-flex items-center justify-center min-h-2xl px-md rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" data-design-text-token="label-md">Reports</a>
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

      {/* Page Header & Export Action */}
      <section className="flex flex-wrap items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface" data-design-text-token="headline-lg">
            Instant Reports
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">
            Month-to-date and monthly averages calculated automatically from your encrypted logs.
          </p>
        </div>

        <button id="export-csv-btn" type="button" className="inline-flex items-center justify-center gap-sm min-h-2xl px-lg py-sm rounded-md bg-light-primary text-light-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:scale-[1.02] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
          <svg className="w-md h-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3v12m0 0l-4-4m4 4l4-4"></path>
            <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"></path>
          </svg>
          <span className="font-label text-label-lg" data-design-text-token="label-lg">Export CSV Report</span>
        </button>
      </section>

      <div id="csv-toast" hidden role="status" className="flex items-center gap-sm p-md rounded-md bg-light-primary-container text-light-on-primary-container">
        <span className="font-label text-label-md" data-design-text-token="label-md">Doctor-ready CSV report prepared for December 2026 (64 readings).</span>
      </div>

      {/* KPI Summary Cards */}
      <section aria-label="Monthly averages" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
        <article className="h-full flex flex-col justify-between gap-sm p-xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">MTD Average</span>
          <div className="flex items-baseline gap-xs">
            <span className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">111</span>
            <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">mg/dL</span>
          </div>
          <span className="font-label text-label-sm text-light-primary" data-design-text-token="label-sm">Dec 1 – Dec 16</span>
        </article>

        <article className="h-full flex flex-col justify-between gap-sm p-xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">30-Day Average</span>
          <div className="flex items-baseline gap-xs">
            <span className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">114</span>
            <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">mg/dL</span>
          </div>
          <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">-3 mg/dL vs prior month</span>
        </article>

        <article className="h-full flex flex-col justify-between gap-sm p-xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">Time in Range</span>
          <div className="flex items-baseline gap-xs">
            <span className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">92%</span>
          </div>
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums" data-design-text-token="body-sm">Target 70–140 mg/dL</span>
        </article>

        <article className="h-full flex items-center justify-between gap-md p-xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">Doctor Export</span>
            <span className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">CSV Ready</span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums" data-design-text-token="body-sm">64 logs this month</span>
          </div>
          <img src="/img/b64-2.png" alt="CSV export sheet" className="w-3xl h-3xl rounded-md object-cover shrink-0" />
        </article>
      </section>

      {/* Slot-by-Slot Breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-lg items-stretch">
        <article className="lg:col-span-2 flex flex-col gap-lg p-xl rounded-lg bg-light-surface-container-lowest shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <header className="flex items-center justify-between gap-md">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">MTD Average by Slot</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Compare fasting vs post-meal responses across December.</p>
            </div>
          </header>

          <div className="flex flex-col gap-md">
            <div className="flex items-center justify-between gap-md p-md rounded-md bg-light-surface-container-low">
              <div className="flex items-center gap-md">
                <img src="/img/lh3-4.png" alt="Morning" className="w-xl h-xl rounded-sm object-cover" />
                <span className="font-label text-label-lg text-light-on-surface" data-design-text-token="label-lg">Morning (Fasting)</span>
              </div>
              <span className="font-headline text-title-md text-light-on-surface tabular-nums" data-design-text-token="title-md">96 mg/dL</span>
            </div>

            <div className="flex items-center justify-between gap-md p-md rounded-md bg-light-surface-container-low">
              <div className="flex items-center gap-md">
                <img src="/img/lh3-5.png" alt="After Breakfast" className="w-xl h-xl rounded-sm object-cover" />
                <span className="font-label text-label-lg text-light-on-surface" data-design-text-token="label-lg">After Breakfast</span>
              </div>
              <span className="font-headline text-title-md text-light-on-surface tabular-nums" data-design-text-token="title-md">119 mg/dL</span>
            </div>

            <div className="flex items-center justify-between gap-md p-md rounded-md bg-light-surface-container-low">
              <div className="flex items-center gap-md">
                <img src="/img/lh3-6.png" alt="After Lunch" className="w-xl h-xl rounded-sm object-cover" />
                <span className="font-label text-label-lg text-light-on-surface" data-design-text-token="label-lg">After Lunch</span>
              </div>
              <span className="font-headline text-title-md text-light-on-surface tabular-nums" data-design-text-token="title-md">114 mg/dL</span>
            </div>

            <div className="flex items-center justify-between gap-md p-md rounded-md bg-light-surface-container-low">
              <div className="flex items-center gap-md">
                <img src="/img/lh3-7.png" alt="After Dinner" className="w-xl h-xl rounded-sm object-cover" />
                <span className="font-label text-label-lg text-light-on-surface" data-design-text-token="label-lg">After Dinner</span>
              </div>
              <span className="font-headline text-title-md text-light-on-surface tabular-nums" data-design-text-token="title-md">116 mg/dL</span>
            </div>
          </div>
        </article>

        <article className="flex flex-col justify-between gap-md p-xl rounded-lg bg-light-surface-container-low shadow-[0_4px_20px_-2px_rgba(17,24,39,0.04)]">
          <img src="/img/lh3-1.png" alt="Instant reports visualization" className="w-full h-44 rounded-md object-cover" />
          <div className="flex flex-col gap-xs">
            <h2 className="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">Steady Progress</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
              Your post-breakfast readings improved by 6 mg/dL over the last two weeks.
            </p>
          </div>
          <a href="../dashboard/DailyDashboard.html" className="inline-flex items-center justify-center min-h-2xl px-lg rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" data-design-text-token="label-md">
            Back to Today
          </a>
        </article>
      </section>

    </main>

    {/* Shared App Shell Footer */}
    <footer className="w-full max-w-5xl mx-auto px-lg md:px-xl py-lg border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-md">
      <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
        Sweety · End-to-end encrypted metabolic log
      </p>
      <a href="../settings/SchedulePrivacy.html" className="font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm" data-design-text-token="label-md">
        Manage Schedule &amp; Target Range
      </a>
    </footer>

  </div>
    </div>
  );
}
