const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(express.json());

// Proxy vers les services avec pathRewrite
app.use('/api/auth', createProxyMiddleware({
  target: 'http://auth-service:3001',
  changeOrigin: true,
  pathRewrite: { '^/api/auth': '' } // supprime /api/auth avant de forwarder
}));

app.use('/api/tasks', createProxyMiddleware({
  target: 'http://task-service:3002',
  changeOrigin: true,
  pathRewrite: { '^/api/tasks': '' }
}));

app.use('/api/users', createProxyMiddleware({
  target: 'http://user-service:3003',
  changeOrigin: true,
  pathRewrite: { '^/api/users': '' }
}));

app.use('/api/notifications', createProxyMiddleware({
  target: 'http://notification-service:3004',
  changeOrigin: true,
  pathRewrite: { '^/api/notifications': '' }
}));

// Route de test
app.get('/', (req, res) => {
  res.json({
    message: 'API Gateway is running!',
    endpoints: [
      '/api/auth/register - POST - Register user',
      '/api/auth/login - POST - Login user',
      '/api/tasks - POST - Create task',
      '/api/tasks/user/:userId - GET - Get user tasks'
    ]
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Gateway running on port ${PORT}`);
})
