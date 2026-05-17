const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const LOG_FILE = path.join(__dirname, 'simulation.log');

// Middleware for logging all requests and responses
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    const logEntry = `[${new Date().toISOString()}] ${req.method} ${req.url} - ${res.statusCode} (${duration}ms) - Body: ${JSON.stringify(req.body)}\n`;
    fs.appendFileSync(LOG_FILE, logEntry);
  });
  next();
});

// Mock Data
let users = [
  { id: 1, name: 'John Participant', email: 'participant@test.com', role: 'Participant' },
  { id: 2, name: 'Admin Sarah', email: 'admin@test.com', role: 'Admin' },
  { id: 3, name: 'Finance Mike', email: 'finance@test.com', role: 'Finance' },
  { id: 4, name: 'Assessor Dave', email: 'assessor@test.com', role: 'Assessor' },
];

let programs = [
  { id: 1, title: 'Digital Marketing Professional', description: 'Intensive course on digital marketing.', duration_days: 30, quota: 50, status: 'active' },
  { id: 2, title: 'Cyber Security Specialist', description: 'Foundational cyber security.', duration_days: 15, quota: 30, status: 'active' },
];

let registrations = [
  { id: 101, user_id: 1, program_id: 1, status: 'approved', participant_name: 'John Participant', program_title: 'Digital Marketing Professional' },
  { id: 102, user_id: 1, program_id: 2, status: 'payment_pending', participant_name: 'John Participant', program_title: 'Cyber Security Specialist' },
];

let certificates = [
  { id: 501, certificate_number: 'CERT-A1B2-2026', user_id: 1, program_id: 1, issue_date: '2026-05-01', program_name: 'Digital Marketing Professional' },
];

let invoices = [
  { id: 1, registration_id: 101, amount: 2500000, status: 'paid', participant_name: 'John Participant' },
  { id: 2, registration_id: 102, amount: 1500000, status: 'unpaid', participant_name: 'John Participant' },
];

let assessments = [
  { id: 201, user_id: 1, program_id: 1, status: 'completed', participant_name: 'John Participant', program_title: 'Digital Marketing Professional', scheduled_date: '2026-04-20' },
];

// --- Auth Service Mocks ---
app.post('/auth/login', (req, res) => {
  const { email } = req.body;
  const user = users.find(u => u.email === email);
  if (user) {
    res.json({ token: 'mock-jwt-token', user });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/auth/validate', (req, res) => {
  res.json({ user: users[0] });
});

// --- User Service Mocks ---
app.get('/users/profile/:id', (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  res.json(user || { error: 'Not found' });
});

// --- Program Service Mocks ---
app.get('/programs', (req, res) => res.json(programs));
app.get('/programs/:id', (req, res) => {
  const prog = programs.find(p => p.id == req.params.id);
  res.json(prog || { error: 'Not found' });
});

// --- Registration Service Mocks ---
app.post('/register', (req, res) => {
  const newReg = { id: Date.now(), ...req.body, status: 'submitted' };
  registrations.push(newReg);
  res.status(201).json(newReg);
});

app.get('/registrations/my', (req, res) => {
  const myRegs = registrations.map(r => ({ ...r, program_title: programs.find(p => p.id === r.program_id)?.title }));
  res.json(myRegs);
});

app.get('/registrations/pending', (req, res) => {
  const pending = registrations.filter(r => r.status === 'submitted');
  res.json(pending);
});

app.patch('/registration/verify/:id', (req, res) => {
  const reg = registrations.find(r => r.id == req.params.id);
  if (reg) {
    reg.status = req.body.status;
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

// --- Payment Service Mocks ---
app.post('/payments/invoice', (req, res) => {
  const inv = { id: Date.now(), ...req.body, amount: 2500000, status: 'unpaid' };
  invoices.push(inv);
  res.status(201).json(inv);
});

app.get('/payments/invoices', (req, res) => res.json(invoices));

app.post('/payments/webhook', (req, res) => {
  const inv = invoices.find(i => i.id == req.body.invoice_id);
  if (inv) {
    inv.status = 'paid';
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Invoice not found' });
  }
});

// --- Assessment Service Mocks ---
app.get('/assessments/my', (req, res) => res.json(assessments));
app.post('/assess/decision', (req, res) => {
  const ass = assessments.find(a => a.id == req.body.assessment_id);
  if (ass) {
    ass.status = req.body.final_decision === 'competent' ? 'completed' : 'nyc';
    res.status(201).json({ success: true });
  } else {
    res.status(404).json({ error: 'Assessment not found' });
  }
});

// --- Certificate Service Mocks ---
app.get('/certificates/my', (req, res) => res.json(certificates));
app.get('/certificates/verify/:num', (req, res) => {
  const cert = certificates.find(c => c.certificate_number === req.params.num);
  if (cert) {
    res.json({ valid: true, ...cert });
  } else {
    res.status(404).json({ error: 'Invalid certificate' });
  }
});

app.post('/certificates/generate', (req, res) => {
  const cert = { 
    id: Date.now(), 
    certificate_number: 'CERT-MOCK-123', 
    ...req.body, 
    issue_date: new Date().toISOString() 
  };
  certificates.push(cert);
  res.status(201).json(cert);
});

// --- Reporting Service Mocks ---
app.get('/reports/dashboard', (req, res) => {
  res.json({
    summary: { totalParticipants: users.length, totalRevenue: 2500000, completionRate: 50, activePrograms: programs.length },
    charts: { revenueTrend: [], programPerformance: [] }
  });
});

const PORT = 8080;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Mock Backend running on port ${PORT}`);
});
