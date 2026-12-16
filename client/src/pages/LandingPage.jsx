import { Link } from 'react-router-dom';
import SFSymbol from '../components/SFSymbol.jsx';

export default function LandingPage() {
  return (
    <div className="landing">
      <section className="hero">
        <span className="hero-eyebrow">NEW</span>
        <h1 className="hero-title">Master your metabolic health.</h1>
        <p className="hero-sub">
          Track, analyze, and understand your blood glucose with a beautifully simple, privacy-first experience.
        </p>
        <div className="hero-cta">
          <Link to="/register" className="btn-primary-link">
            Start Tracking Free
          </Link>
          <Link to="/login" className="btn-text-link">
            Log in &rsaquo;
          </Link>
        </div>

        <div className="hero-mockup" aria-hidden="true">
          <div className="mockup-pill">Morning · 105 mg/dL</div>
          <div className="mockup-pill">After Breakfast · 132 mg/dL</div>
          <div className="mockup-pill">After Lunch · 128 mg/dL</div>
        </div>
      </section>

      <section className="bento-grid">
        <div className="bento-card">
          <SFSymbol name="clock" size={24} />
          <h3>Smart Scheduling</h3>
          <p className="muted">4 daily slots. Gentle reminders. Never miss a reading.</p>
        </div>
        <div className="bento-card">
          <SFSymbol name="chart" size={24} />
          <h3>Instant Reports</h3>
          <p className="muted">Daily, monthly, and MTD averages calculated instantly.</p>
        </div>
        <div className="bento-card">
          <SFSymbol name="lock" size={24} />
          <h3>Privacy First</h3>
          <p className="muted">Your health data is encrypted and yours alone.</p>
        </div>
        <div className="bento-card">
          <SFSymbol name="moon" size={24} />
          <h3>Dark Mode</h3>
          <p className="muted">Easy on the eyes, day or night.</p>
        </div>
      </section>

      <section className="trust-section">
        <p className="muted">Trusted by individuals managing their health daily · Secure with Supabase</p>
      </section>

      <section className="final-cta">
        <h2>Ready to take control?</h2>
        <Link to="/register" className="btn-primary-link">
          Create Free Account
        </Link>
        <footer className="landing-footer">
          <span className="muted">Designed with Apple HIG principles · Sweety</span>
        </footer>
      </section>
    </div>
  );
}
