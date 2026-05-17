const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');
const { validateToken } = require('./middleware/auth.middleware');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Public Routes (no auth required)
app.use('/auth', createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  pathRewrite: { '^/auth': '/auth' }
}));

// Protected Routes (auth required)
app.use('/users', validateToken, createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true,
  pathRewrite: { '^/users': '/users' }
}));

app.use('/programs', validateToken, createProxyMiddleware({
  target: 'http://localhost:3003',
  changeOrigin: true,
  pathRewrite: { '^/programs': '/programs' }
}));

app.use('/registrations', validateToken, createProxyMiddleware({
  target: 'http://localhost:3004',
  changeOrigin: true,
  pathRewrite: { '^/registrations': '/registrations' }
}));

app.use('/documents', validateToken, createProxyMiddleware({
  target: 'http://localhost:3005',
  changeOrigin: true,
  pathRewrite: { '^/documents': '/documents' }
}));

app.use('/payments', validateToken, createProxyMiddleware({
  target: 'http://localhost:3006',
  changeOrigin: true,
  pathRewrite: { '^/payments': '/payments' }
}));

app.use('/assessments', validateToken, createProxyMiddleware({
  target: 'http://localhost:3007',
  changeOrigin: true,
  pathRewrite: { '^/assessments': '/assessments' }
}));

app.use('/certificates', validateToken, createProxyMiddleware({
  target: 'http://localhost:3007', // Certificate service port
  changeOrigin: true,
  pathRewrite: { '^/certificates': '/certificates' }
}));

app.use('/notifications', validateToken, createProxyMiddleware({
  target: 'http://localhost:8084',
  changeOrigin: true,
  pathRewrite: { '^/notifications': '/notifications' }
}));

app.use('/reports', validateToken, createProxyMiddleware({
  target: 'http://localhost:8085',
  changeOrigin: true,
  pathRewrite: { '^/reports': '/reports' }
}));

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'api-gateway' });
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
