import { useEffect, useState } from 'react';
import { apiFetch } from '../api.js';
import BottomSheet from '../components/BottomSheet.jsx';
import SFSymbol from '../components/SFSymbol.jsx';
import { useToast } from '../components/GlobalToast.jsx';
import VisualStrip from '../components/VisualStrip.jsx';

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
  const { showToast } = useToast();
  const [type, setType] = useState('daily');
  const [date, setDate] = useState(todayISO);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [shareOpen, setShareOpen] = useState(false);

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

            <div className="report-actions-bar">
              <div className="search-bar">
                <SFSymbol name="search" size={16} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by slot or date"
                  aria-label="Search readings"
                />
              </div>
              <button type="button" className="btn-secondary" onClick={() => setShareOpen(true)}>
                <SFSymbol name="share" size={16} /> Export
              </button>
            </div>

            {report.count === 0 ? (
              <div className="empty-state">
                <p className="muted">No readings recorded for this period.</p>
              </div>
            ) : (
              <ul className="reading-list">
                {report.readings
                  .filter((r) => {
                    if (!query.trim()) return true;
                    const q = query.toLowerCase();
                    return (
                      r.date.toLowerCase().includes(q) ||
                      (r.slotLabel || r.slot).toLowerCase().includes(q) ||
                      String(r.value).includes(q)
                    );
                  })
                  .map((r) => (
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

            <BottomSheet open={shareOpen} onClose={() => setShareOpen(false)} title="Export Report">
              <div className="stack">
                <button
                  type="button"
                  onClick={() => {
                    const csv = ['date,slot,value', ...report.readings.map((r) => `${r.date},${r.slot},${r.value}`)].join('\n');
                    navigator.clipboard?.writeText(csv);
                    setShareOpen(false);
                    showToast('CSV Copied');
                  }}
                >
                  Copy CSV
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: 'Sweety Glucose Report',
                        text: `Sweety (${report.from} to ${report.to}): ${report.count} readings, avg ${report.average ?? '—'} mg/dL`,
                      });
                    }
                    setShareOpen(false);
                  }}
                >
                  Share Summary
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setShareOpen(false);
                    window.print();
                  }}
                >
                  Print / Save PDF
                </button>
              </div>
            </BottomSheet>
          </>
        ) : null}
      </section>
      <VisualStrip />
    </div>
  );
}
