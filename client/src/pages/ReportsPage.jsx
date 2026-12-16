import { useEffect, useState } from 'react';
import { apiFetch } from '../api.js';

const TABS = [
  { type: 'daily', label: 'Daily' },
  { type: 'mtd', label: 'Month-to-date' },
  { type: 'monthly', label: 'Last month' },
];

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function ReportsPage() {
  const [type, setType] = useState('daily');
  const [date, setDate] = useState(todayISO);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    apiFetch(`/api/reports?type=${encodeURIComponent(type)}&date=${encodeURIComponent(date)}`)
      .then((data) => {
        if (!cancelled) setReport(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [type, date]);

  return (
    <div className="stack-lg">
      <section className="card stack">
        <div className="report-controls">
          <div className="segmented-control" role="group" aria-label="Report range">
            <div
              className="segmented-thumb"
              style={{ transform: `translateX(${TABS.findIndex((t) => t.type === type) * 100}%)` }}
              aria-hidden="true"
            />
            {TABS.map((t) => (
              <button
                key={t.type}
                type="button"
                aria-pressed={type === t.type}
                className={type === t.type ? 'segmented-btn active' : 'segmented-btn'}
                onClick={() => setType(t.type)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <label className="field report-date">
            <span>Reference date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        </div>

        {error && <p className="error-banner">{error}</p>}

        {loading ? (
          <p className="muted">Loading report...</p>
        ) : report ? (
          <>
            <p className="muted">
              Range: <strong>{report.from}</strong> to <strong>{report.to}</strong>
            </p>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="muted">Readings</span>
                <strong>{report.count}</strong>
              </div>
              <div className="stat-card">
                <span className="muted">Average</span>
                <strong>{report.average !== null ? `${report.average} mg/dL` : '—'}</strong>
              </div>
              <div className="stat-card">
                <span className="muted">Highest</span>
                <strong>{report.highest !== null ? `${report.highest} mg/dL` : '—'}</strong>
              </div>
              <div className="stat-card">
                <span className="muted">Lowest</span>
                <strong>{report.lowest !== null ? `${report.lowest} mg/dL` : '—'}</strong>
              </div>
            </div>

            {report.count === 0 ? (
              <div className="empty-state">
                <p className="muted">No readings recorded for this period.</p>
              </div>
            ) : (
              <ul className="reading-list">
                {report.readings.map((r) => (
                  <li key={r.id} className="reading-row">
                    <div className="reading-info">
                      <strong>{r.value} mg/dL</strong>
                      <span className="muted">
                        {r.date} · {r.slotLabel || r.slot}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : null}
      </section>
    </div>
  );
}
