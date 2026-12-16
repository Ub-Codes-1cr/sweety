import pg from 'pg';
import 'dotenv/config';

const { Pool } = pg;

const rawConnectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const isLocal = !rawConnectionString || rawConnectionString.includes('localhost') || rawConnectionString.includes('127.0.0.1');
const connectionString = isLocal
  ? rawConnectionString
  : rawConnectionString.replace(/([?&])sslmode=[^&]*(&?)/, (_m, p1, p2) => (p2 ? p1 : ''));

export const pool = new Pool({
  connectionString,
  connectionTimeoutMillis: 5000,
  ...(isLocal ? {} : { ssl: { rejectUnauthorized: false } }),
});
