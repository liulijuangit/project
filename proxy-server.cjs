const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

// API配置
const API_BASE = 'http://nocapi.inner.sdns.ksyun.com/nocapi';
const ACCESS_TOKEN = '1577105561a832b4beb6791ab9ee7e8d';
const PORT = 3000;

// 代理API请求
function proxyApiRequest(req, res) {
    const apiPath = req.url.substring(4); // 移除 /api 前缀
    const targetUrl = `${API_BASE}${apiPath}`;
    
    console.log(`[代理] ${req.method} ${targetUrl}`);
    
    const url = new URL(targetUrl);
    const options = {
        hostname: url.hostname,
        port: 80,
        path: url.pathname + url.search,
        method: req.method,
        headers: {
            'Content-Type': 'application/json',
            'Access-Token': ACCESS_TOKEN,
            'Host': 'nocapi.inner.sdns.ksyun.com'
        }
    };
    
    const proxyReq = http.request(options, (proxyRes) => {
        console.log(`[响应] 状态码: ${proxyRes.statusCode}`);
        
        // 设置CORS头
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Access-Token');
        res.setHeader('Content-Type', 'application/json');
        
        res.writeHead(proxyRes.statusCode);
        
        let data = '';
        proxyRes.on('data', chunk => {
            data += chunk;
        });
        
        proxyRes.on('end', () => {
            console.log(`[数据] 返回 ${data.length} 字节`);
            res.end(data);
        });
    });
    
    proxyReq.on('error', (error) => {
        console.error(`[错误] ${error.message}`);
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Content-Type', 'application/json');
        res.writeHead(500);
        res.end(JSON.stringify({
            code: 500,
            msg: `代理错误: ${error.message}`,
            data: null
        }));
    });
    
    // 处理POST请求体
    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', () => {
            proxyReq.write(body);
            proxyReq.end();
        });
    } else {
        proxyReq.end();
    }
}

// 处理静态文件
function serveStaticFile(filePath, res) {
    const extname = path.extname(filePath);
    const contentType = {
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.png': 'image/png',
        '.jpg': 'image/jpg'
    }[extname] || 'text/plain; charset=utf-8';
    
    fs.readFile(filePath, 'utf8', (error, content) => {
        if (error) {
            console.error(`[文件错误] ${filePath}: ${error.message}`);
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('404 - 文件未找到: ' + filePath);
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('500 - 服务器错误: ' + error.message);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
}

// 主服务器
const server = http.createServer((req, res) => {
    console.log(`[请求] ${req.method} ${req.url}`);
    
    // 处理OPTIONS预检请求
    if (req.method === 'OPTIONS') {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Access-Token');
        res.writeHead(200);
        res.end();
        return;
    }
    
    // 代理API请求
    if (req.url.startsWith('/api/')) {
        proxyApiRequest(req, res);
        return;
    }
    
    // 服务静态文件
    // 移除查询参数，避免Qoder浏览器预览时添加的id参数导致404
    const urlWithoutQuery = req.url.split('?')[0];
    let filePath = '.' + urlWithoutQuery;
    if (filePath === './') {
        filePath = './standalone.html';
    }
    
    serveStaticFile(filePath, res);
});

server.listen(PORT, () => {
    console.log('='.repeat(60));
    console.log('  API代理服务器已启动');
    console.log('='.repeat(60));
    console.log(`  服务地址: http://localhost:${PORT}`);
    console.log(`  主页面: http://localhost:${PORT}/standalone.html`);
    console.log(`  API测试: http://localhost:${PORT}/api-test-prod.html`);
    console.log('');
    console.log(`  代理路径: /api/* -> ${API_BASE}/*`);
    console.log('='.repeat(60));
    console.log('\n按 Ctrl+C 停止服务器\n');
});
