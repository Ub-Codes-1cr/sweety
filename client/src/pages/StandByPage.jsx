import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch } from '../api.js';

export default function StandByPage() {
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    apiFetch('/api/readings')
      .then((data) => {
        if (data.readings?.length) setLatest(data.readings[0]);
      })
      .catch(() => {});
  }, []);

  const inRange = latest && latest.value >= 70 && latest.value <= 180;

  return (
    <div className={latest ? (inRange ? 'standby-screen ok' : 'standby-screen warn') : 'standby-screen'}>
      <div className="standby-content">
        <span className="standby-label">LATEST GLUCOSE</span>
        <strong className="standby-value">{latest ? latest.value : '—'}</strong>
        <span className="standby-unit">mg/dL</span>
        {latest && (
          <span className="standby-meta">
            {String(latest.date ?? latest.reading_date).slice(0, 10)} · {latest.slot.replace('_', ' ')}
          </span>
        )}
        <Link to="/" className="standby-exit">
          Exit StandBy
        </Link>
      </div>
    </div>
  );
}
