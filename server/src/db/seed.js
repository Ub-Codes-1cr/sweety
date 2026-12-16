import bcrypt from 'bcryptjs';
import 'dotenv/config';
import { pool } from './pool.js';

const SLOTS = ['morning', 'after_breakfast', 'after_lunch', 'after_dinner'];

function isoDaysAgo(daysAgo) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

async function upsertUser(name, email, password) {
  const hash = await bcrypt.hash(password, 10);
  const res = await pool.query(
    `INSERT INTO users (name, email, password_hash)
     VALUES ($1, $2, $3)
     ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name
     RETURNING id`,
    [name, email, hash]
  );
  return res.rows[0].id;
}

async function seed() {
  const demoId = await upsertUser('Demo User', 'demo@sweety.app', 'demo1234');
  await upsertUser('Empty User', 'empty@sweety.app', 'empty1234');

  // Insert ~40 readings over the last ~45 days for demo@sweety.app
  let inserted = 0;
  for (let day = 1; day <= 40; day += 1) {
    const dateStr = isoDaysAgo(day);
    const slot = SLOTS[day % SLOTS.length];
    const value = 95 + ((day * 7) % 65);
    await pool.query(
      `INSERT INTO readings (user_id, reading_date, slot, value)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, reading_date, slot) DO NOTHING`,
      [demoId, dateStr, slot, value]
    );
    inserted += 1;
  }

  console.log(`Seeded demo@sweety.app (${inserted} readings) and empty@sweety.app (0 readings).`);
  await pool.end();
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
