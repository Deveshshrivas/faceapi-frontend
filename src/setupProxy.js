const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:8000', // Django backend
      changeOrigin: true,
    })
  );
  app.use(
    '/Registration',
    createProxyMiddleware({
      target: 'http://localhost:3000', // Node backend
      changeOrigin: true,
    })
  );
};