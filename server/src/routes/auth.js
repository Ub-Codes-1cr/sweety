import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../db/pool.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const SALT_ROUNDS = 10;

function signToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET || process.env.SUPABASE_JWT_SECRET, { expiresIn: '7d' });
}

router.post('/register', async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!name) {
    return res.status(400).json({ error: { field: 'name', message: 'Name is required.' } });
  }
  if (!email) {
    return res.status(400).json({ error: { field: 'email', message: 'Email is required.' } });
  }
  if (password.length < 8) {
    return res
      .status(400)
      .json({ error: { field: 'password', message: 'Password must be at least 8 characters.' } });
  }

  try {
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rowCount > 0) {
      return res
        .status(409)
        .json({ error: { field: 'email', message: 'An account with this email already exists.' } });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const result = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, passwordHash]
    );

    const user = result.rows[0];
    const token = signToken(user.id);
    return res.status(201).json({ token, user });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ error: { message: err.message || 'Registration failed.' } });
  }
});

router.post('/login', async (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  const result = await pool.query(
    'SELECT id, name, email, password_hash FROM users WHERE email = $1',
    [email]
  );

  const row = result.rows[0];
  const valid = row ? await bcrypt.compare(password, row.password_hash) : false;

  if (!row || !valid) {
    return res.status(401).json({ error: { message: 'Email or password is incorrect.' } });
  }

  const user = { id: row.id, name: row.name, email: row.email };
  const token = signToken(user.id);
  return res.status(200).json({ token, user });
});

router.get('/me', requireAuth, async (req, res) => {
  const result = await pool.query('SELECT id, name, email FROM users WHERE id = $1', [req.userId]);
  if (result.rowCount === 0) {
    return res.status(401).json({ error: { message: 'Authentication required.' } });
  }
  return res.status(200).json({ user: result.rows[0] });
});

export default router;
