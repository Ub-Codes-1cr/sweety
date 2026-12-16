import { useEffect, useState } from 'react';
import { apiFetch } from '../api.js';
import BottomSheet from '../components/BottomSheet.jsx';
import SFSymbol from '../components/SFSymbol.jsx';
import { useToast } from '../components/GlobalToast.jsx';
import VisualStrip from '../components/VisualStrip.jsx';

const SLOTS = [
  { value: 'morning', label: 'Morning' },
  { value: 'after_breakfast', label: 'After breakfast' },
  { value: 'after_lunch', label: 'After lunch' },
  { value: 'after_dinner', label: 'After dinner' },
];

const SLOT_LABELS = Object.fromEntries(SLOTS.map((s) => [s.value, s.label]));

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function ReadingsPage() {
  const { showToast } = useToast();
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);

  // Add form state
  const [readingDate, setReadingDate] = useState(todayISO);
  const [slot, setSlot] = useState('morning');
  const [value, setValue] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Contextual row menu state
  const [menuOpenId, setMenuOpenId] = useState(null);
  // Inline edit state
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [editSlot, setEditSlot] = useState('morning');
  const [editDate, setEditDate] = useState('');

  async function loadReadings() {
    setError('');
    try {
      const data = await apiFetch('/api/readings');
      setReadings(data.readings || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReadings();
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await apiFetch('/api/readings', {
        method: 'POST',
        body: JSON.stringify({
          date: readingDate,
          slot,
          value: Number(value),
        }),
      });
      setReadings((prev) => [data.reading, ...prev]);
      setValue('');
      setSheetOpen(false);
      showToast('Reading Saved');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(r) {
    setEditingId(r.id);
    setEditDate(String(r.date ?? r.reading_date).slice(0, 10));
    setEditSlot(r.slot);
    setEditValue(String(r.value));
    setError('');
  }

  async function handleSaveEdit(id) {
    setError('');
    try {
      const data = await apiFetch(`/api/readings/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
          date: editDate,
          slot: editSlot,
          value: Number(editValue),
        }),
      });
      setReadings((prev) => prev.map((r) => (r.id === id ? data.reading : r)));
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      await apiFetch(`/api/readings/${id}`, { method: 'DELETE' });
      setReadings((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const nextSlot = SLOTS.find(
    (s) => !readings.some((r) => String(r.date ?? r.reading_date).slice(0, 10) === todayISO() && r.slot === s.value)
  );

  return (
    <div className="stack-lg">
      <div className="live-activity-banner">
        <SFSymbol name="clock" size={16} />
        <span>
          {nextSlot ? `Next reading due: ${nextSlot.label}` : 'All 4 readings logged for today'}
        </span>
      </div>

      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Log a reading">
        {error && <p className="error-banner">{error}</p>}
        <form onSubmit={handleAdd} className="stack">
          <label className="field">
            <span>Date</span>
            <input
              type="date"
              required
              value={readingDate}
              onChange={(e) => setReadingDate(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Slot</span>
            <select value={slot} onChange={(e) => setSlot(e.target.value)}>
              {SLOTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Glucose (mg/dL)</span>
            <input
              type="number"
              required
              min={40}
              max={600}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="40 – 600"
            />
          </label>
          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save reading'}
          </button>
        </form>
      </BottomSheet>

      <button
        type="button"
        className="fab-add"
        aria-label="Log a reading"
        onClick={() => {
          setError('');
          setSheetOpen(true);
        }}
      >
        <SFSymbol name="plus" size={22} />
      </button>

      <section className="card">
        <h2>Your readings</h2>
        {loading ? (
          <p className="muted">Loading readings...</p>
        ) : readings.length === 0 ? (
          <p className="muted">No readings logged yet. Add your first reading above.</p>
        ) : (
          <ul className="reading-list">
            {readings.map((r) => (
              <li key={r.id} className="reading-row">
                {editingId === r.id ? (
                  <div className="edit-row">
                    <input
                      type="date"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                    />
                    <select value={editSlot} onChange={(e) => setEditSlot(e.target.value)}>
                      {SLOTS.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={40}
                      max={600}
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                    />
                    <button type="button" onClick={() => handleSaveEdit(r.id)}>
                      Save
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="reading-info">
                      <strong>{r.value} mg/dL</strong>
                      <span className="muted">
                        {String(r.date ?? r.reading_date).slice(0, 10)} · {SLOT_LABELS[r.slot] || r.slot}
                      </span>
                    </div>
                    <div className="row-menu-wrap">
                      <button
                        type="button"
                        className="btn-secondary row-menu-trigger"
                        aria-label="Reading actions"
                        aria-expanded={menuOpenId === r.id}
                        onClick={() => setMenuOpenId((prev) => (prev === r.id ? null : r.id))}
                      >
                        •••
                      </button>
                      {menuOpenId === r.id && (
                        <div className="row-menu" role="menu">
                          <button
                            type="button"
                            role="menuitem"
                            className="row-menu-item"
                            onClick={() => {
                              setMenuOpenId(null);
                              startEdit(r);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            className="row-menu-item danger"
                            onClick={() => {
                              setMenuOpenId(null);
                              handleDelete(r.id);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
      <VisualStrip />
    </div>
  );
}
