const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();
const PORT = 3000;

//文件服务
app.use(express.static(path.join(__dirname, 'dist')));

// API代理中间件
app.use('/api', createProxyMiddleware({
  target: 'http://nocapi.inner.sdns.ksyun.com',
  changeOrigin: true,
  pathRewrite: {
    '^/api': '/nocapi'  //将/api重写为/nocapi
  },
  onProxyReq: (proxyReq, req, res) => {
    // 添加认证头
    proxyReq.setHeader('Access-Token', '1577105561a832b4beb6791ab9ee7e8d');
  },
  onProxyRes: (proxyRes, req, res) => {
    // 添加CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Access-Token');
  }
}));

//处理OPTIONS预检请求
app.options('/api/*', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Access-Token');
  res.status(200).end();
});

// 启动服务器
app.listen(PORT, '0.0.0.0', () => {
  console.log(`========================================`);
  console.log(`  项目时效数据统计看板代理服务器`);
  console.log(`========================================`);
  console.log(`  服务器地址:`);
  console.log(`  - 本地访问: http://localhost:${PORT}`);
  console.log(`  - API代理: http://localhost:${PORT}/api/*`);
  console.log(`  -文件: http://localhost:${PORT}/index.html`);
  console.log(`========================================`);
});