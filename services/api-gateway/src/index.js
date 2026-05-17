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
  target: 'http://auth-service:3001',
  changeOrigin: true,
  pathRewrite: { '^/auth': '/auth' }
}));

// Protected Routes (auth required)
app.use('/users', validateToken, createProxyMiddleware({
  target: 'http://user-service:3002',
  changeOrigin: true,
  pathRewrite: { '^/users': '/users' }
}));

// Future services will be added here
// app.use('/programs', validateToken, createProxyMiddleware({ target: 'http://program-service:3003', ... }));

app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'api-gateway' });
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
