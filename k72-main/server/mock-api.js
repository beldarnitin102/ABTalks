import express from 'express';
import { demoStudent, demoLeaderboard, demoDays } from '../src/data/mock.js';

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  next();
});

app.get('/api/student/me', (req, res) => {
  // Require an Authorization header for user-specific data.
  const auth = req.headers.authorization || '';

  if (!auth.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }

  const completion = Math.round((demoStudent.totalSubmitted / 60) * 100);
  const standing = {
    completion,
    title: demoStudent.currentStreak >= 7 ? 'Building momentum' : 'Getting started',
  };

  res.json({ ok: true, student: demoStudent, standing });
});


// Auth endpoints for login flow
app.post('/api/auth/send-otp', (req, res) => {
  const { email } = req.body || {};

  if (!email) {
    return res.status(400).json({ ok: false, error: 'Email required' });
  }

  // In a mock environment we return a dev code so the UI can auto-fill.
  const devCode = '123456';

  res.json({ ok: true, message: `Sent code to ${email}`, devCode });
});

app.post('/api/auth/verify-otp', (req, res) => {
  const { email, code } = req.body || {};

  if (!email || !code) {
    return res.status(400).json({ ok: false, error: 'Email and code required' });
  }

  // Accept the dev code or any 6-digit code in this mock.
  if (code !== '123456' && !/^\d{6}$/.test(code)) {
    return res.status(400).json({ ok: false, error: 'Invalid code' });
  }

  // Return a fake token the frontend will store.
  return res.json({ ok: true, token: 'demo-token', email });
});

app.get('/api/student/leaderboard', (req, res) => {
  res.json({ ok: true, leaderboard: demoLeaderboard });
});

app.get('/api/day/:n', (req, res) => {
  const day = Number(req.params.n);
  const task = demoDays.find((d) => d.day === day) || null;
  const submission = demoStudent.submissions.find((s) => s.day === day) || null;

  if (!task) {
    return res.json({ ok: false, error: 'Challenge day not found' });
  }

  res.json({ ok: true, task, submission });
});

app.listen(5000, () => console.log('Mock API listening on http://localhost:5000'));
