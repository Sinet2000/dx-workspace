/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import express from 'express';
import * as path from 'path';
import { getMockUsers } from './data';

const app = express();

app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/api', (req, res) => {
  res.send({ message: 'Welcome to api!' });
});

app.get('/api/status', (req, res) => {
  res.json({
    service: 'api',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/users', (req, res) => {
  const count = Number.parseInt(String(req.query['count'] ?? ''), 10);
  const safeCount = Number.isFinite(count) && count > 0 ? count : 20;
  res.json(getMockUsers(safeCount));
});

const port = process.env.PORT || 3000;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});
server.on('error', console.error);
