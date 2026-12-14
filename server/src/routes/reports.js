import { Router } from 'express';
import { pool } from '../db/pool.js';
import { requireAuth } from '../middleware/auth.js';
import { SLOT_LABELS, isValidDateString, todayString } from '../validation/reading.js';

const router = Router();
router.use(requireAuth);

const SLOT_ORDER_SQL = `CASE slot
  WHEN 'morning' THEN 1
  WHEN 'after_breakfast' THEN 2
  WHEN 'after_lunch' THEN 3
  WHEN 'after_dinner' THEN 4
END`;

function pad2(n) {
  return String(n).padStart(2, '0');
}

export function getReportRange(type, dateStr) {
  const [y, m] = dateStr.split('-').map(Number);

  if (type === 'daily') {
    return { from: dateStr, to: dateStr };
  }
  if (type === 'mtd') {
    return { from: `${y}-${pad2(m)}-01`, to: dateStr };
  }
  if (type === 'monthly') {
    const prevYear = m === 1 ? y - 1 : y;
    const prevMonth = m === 1 ? 12 : m - 1;
    // Day 0 of the current month in UTC gives the last day of the previous month.
    const lastDay = new Date(Date.UTC(prevYear, prevMonth, 0)).getUTCDate();
    return {
      from: `${prevYear}-${pad2(prevMonth)}-01`,
      to: `${prevYear}-${pad2(prevMonth)}-${pad2(lastDay)}`,
    };
  }
  return null;
}

router.get('/', async (req, res) => {
  const { type } = req.query;
  const dateStr = req.query.date ?? todayString();

  if (!['daily', 'mtd', 'monthly'].includes(type)) {
    return res.status(400).json({ error: { message: 'Invalid report type.' } });
  }
  if (!isValidDateString(dateStr)) {
    return res.status(400).json({ error: { field: 'date', message: 'Enter a valid date.' } });
  }

  const { from, to } = getReportRange(type, dateStr);

  const statsResult = await pool.query(
    `SELECT
       COUNT(*)::int AS count,
       MAX(value)::int AS highest,
       MIN(value)::int AS lowest,
       ROUND(AVG(value)::numeric, 1)::float AS average
     FROM readings
     WHERE user_id = $1 AND reading_date BETWEEN $2 AND $3`,
    [req.userId, from, to]
  );

  const rowsResult = await pool.query(
    `SELECT id, to_char(reading_date, 'YYYY-MM-DD') AS date, slot, value
     FROM readings
     WHERE user_id = $1 AND reading_date BETWEEN $2 AND $3
     ORDER BY reading_date DESC, ${SLOT_ORDER_SQL} ASC`,
    [req.userId, from, to]
  );

  const stats = statsResult.rows[0];
  const readings = rowsResult.rows.map((r) => ({
    id: r.id,
    date: r.date,
    slot: r.slot,
    slotLabel: SLOT_LABELS[r.slot],
    value: r.value,
  }));

  return res.status(200).json({
    type,
    from,
    to,
    count: stats.count,
    highest: stats.count === 0 ? null : stats.highest,
    lowest: stats.count === 0 ? null : stats.lowest,
    average: stats.count === 0 ? null : stats.average,
    readings,
  });
});

export default router;
