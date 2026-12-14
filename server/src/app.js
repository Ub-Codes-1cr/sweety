import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import readingsRoutes from './routes/readings.js';
import reportsRoutes from './routes/reports.js';

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    })
  );
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/readings', readingsRoutes);
  app.use('/api/reports', reportsRoutes);

  return app;
}
