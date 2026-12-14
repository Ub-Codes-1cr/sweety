import { Router } from 'express';
import { pool } from '../db/pool.js';
import { requireAuth } from '../middleware/auth.js';
import {
  SLOT_LABELS,
  VALID_SLOTS,
  isValidDateString,
  validateReading,
} from '../validation/reading.js';

const router = Router();
router.use(requireAuth);

const SLOT_ORDER_SQL = `CASE slot
  WHEN 'morning' THEN 1
  WHEN 'after_breakfast' THEN 2
  WHEN 'after_lunch' THEN 3
  WHEN 'after_dinner' THEN 4
END`;

function formatReading(row) {
  return {
    id: row.id,
    date: row.date,
    slot: row.slot,
    slotLabel: SLOT_LABELS[row.slot],
    value: row.value,
  };
}

router.get('/', async (req, res) => {
  const { date } = req.query;
  const params = [req.userId];
  let where = 'user_id = $1';

  if (date !== undefined) {
    if (!isValidDateString(date)) {
      return res.status(400).json({ error: { field: 'date', message: 'Enter a valid date.' } });
    }
    params.push(date);
    where += ' AND reading_date = $2';
  }

  const result = await pool.query(
    `SELECT id, to_char(reading_date, 'YYYY-MM-DD') AS date, slot, value
     FROM readings
     WHERE ${where}
     ORDER BY reading_date DESC, ${SLOT_ORDER_SQL} ASC`,
    params
  );

  return res.status(200).json({ readings: result.rows.map(formatReading) });
});

router.post('/', async (req, res) => {
  const { date, slot, value } = req.body || {};

  if (!isValidDateString(date)) {
    return res.status(400).json({ error: { field: 'date', message: 'Enter a valid date.' } });
  }
  if (!VALID_SLOTS.includes(slot)) {
    return res
      .status(400)
      .json({ error: { field: 'slot', message: 'Choose one of the four time slots.' } });
  }

  const existing = await pool.query(
    'SELECT id, slot FROM readings WHERE user_id = $1 AND reading_date = $2',
    [req.userId, date]
  );

  const err = validateReading({ date, slot, value }, { existingForDate: existing.rows });
  if (err) {
    return res.status(422).json({ error: err });
  }

  const result = await pool.query(
    `INSERT INTO readings (user_id, reading_date, slot, value)
     VALUES ($1, $2, $3, $4)
     RETURNING id, to_char(reading_date, 'YYYY-MM-DD') AS date, slot, value`,
    [req.userId, date, slot, Number(value)]
  );

  return res.status(201).json({ reading: formatReading(result.rows[0]) });
});

router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(404).json({ error: { message: 'Reading not found.' } });
  }

  const owned = await pool.query('SELECT id FROM readings WHERE id = $1 AND user_id = $2', [
    id,
    req.userId,
  ]);
  if (owned.rowCount === 0) {
    return res.status(404).json({ error: { message: 'Reading not found.' } });
  }

  const { date, slot, value } = req.body || {};
  if (!isValidDateString(date)) {
    return res.status(400).json({ error: { field: 'date', message: 'Enter a valid date.' } });
  }
  if (!VALID_SLOTS.includes(slot)) {
    return res
      .status(400)
      .json({ error: { field: 'slot', message: 'Choose one of the four time slots.' } });
  }

  const existing = await pool.query(
    'SELECT id, slot FROM readings WHERE user_id = $1 AND reading_date = $2',
    [req.userId, date]
  );

  const err = validateReading(
    { date, slot, value },
    { existingForDate: existing.rows, excludeId: id }
  );
  if (err) {
    return res.status(422).json({ error: err });
  }

  const result = await pool.query(
    `UPDATE readings
     SET reading_date = $1, slot = $2, value = $3, updated_at = now()
     WHERE id = $4 AND user_id = $5
     RETURNING id, to_char(reading_date, 'YYYY-MM-DD') AS date, slot, value`,
    [date, slot, Number(value), id, req.userId]
  );

  return res.status(200).json({ reading: formatReading(result.rows[0]) });
});

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(404).json({ error: { message: 'Reading not found.' } });
  }

  const result = await pool.query('DELETE FROM readings WHERE id = $1 AND user_id = $2', [
    id,
    req.userId,
  ]);
  if (result.rowCount === 0) {
    return res.status(404).json({ error: { message: 'Reading not found.' } });
  }

  return res.status(204).end();
});

export default router;
