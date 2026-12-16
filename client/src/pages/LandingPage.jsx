import { Link } from 'react-router-dom';
import SFSymbol from '../components/SFSymbol.jsx';
import VisualStrip from '../components/VisualStrip.jsx';

const MARQUEE_TEXT =
  '4 daily slots · Instant reports · Privacy-first · Built for daily clarity · Zero clutter · ';

export default function LandingPage() {
  return (
    <div className="landing">
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          <span>{MARQUEE_TEXT.repeat(3)}</span>
          <span>{MARQUEE_TEXT.repeat(3)}</span>
        </div>
      </div>

      <section className="hero">
        <span className="hero-eyebrow">SWEETY · BLOOD GLUCOSE TRACKER</span>
        <h1 className="hero-title">Master your metabolic health.</h1>
        <p className="hero-sub">
          Track, analyze, and understand your blood glucose with a beautifully simple, privacy-first experience.
        </p>
        <div className="hero-cta">
          <Link to="/register" className="btn-primary-link">
            Claim Early Access
          </Link>
          <Link to="/login" className="btn-text-link">
            Log in &rsaquo;
          </Link>
        </div>

        <div className="hero-mockup">
          <img src="/images/hero-glucose.jpg" alt="Sweety blood glucose tracker preview" className="hero-img" />
        </div>
      </section>

      <section className="bento-grid">
        <div className="bento-card">
          <img src="/images/feature-clock.jpg" alt="Smart Scheduling" className="bento-img" />
          <SFSymbol name="clock" size={24} />
          <h3>Smart Scheduling</h3>
          <p className="muted">4 daily slots. Gentle reminders. Never miss a reading.</p>
        </div>
        <div className="bento-card">
          <img src="/images/feature-chart.jpg" alt="Instant Reports" className="bento-img" />
          <SFSymbol name="chart" size={24} />
          <h3>Instant Reports</h3>
          <p className="muted">Daily, monthly, and MTD averages calculated instantly.</p>
        </div>
        <div className="bento-card">
          <img src="/images/feature-privacy.jpg" alt="Privacy-first security" className="bento-img" />
          <SFSymbol name="lock" size={24} />
          <h3>Privacy First</h3>
          <p className="muted">Your health data is encrypted and yours alone.</p>
        </div>
        <div className="bento-card">
          <img src="/images/feature-export.jpg" alt="Built for Daily Clarity" className="bento-img" />
          <SFSymbol name="drop" size={24} />
          <h3>Built for Daily Clarity</h3>
          <p className="muted">Log in 5 seconds, export CSVs for your doctor anytime.</p>
        </div>
      </section>

      <section className="founding-card">
        <span className="founding-badge">FIRST 10 FOUNDING MEMBERS</span>
        <h2>Be one of the first 10 people on Sweety.</h2>
        <p className="muted">
          Free forever for founding members — includes unlimited daily logs, instant MTD &amp; monthly reports, and CSV export.
        </p>
        <Link to="/register" className="btn-primary-link">
          Create Free Account
        </Link>
      </section>

      <VisualStrip count={10} />

      <footer className="landing-footer">
        <span className="muted">sweety · Designed with Apple HIG principles</span>
      </footer>
    </div>
  );
}
