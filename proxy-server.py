#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
API代理服务器 - 解决浏览器CORS跨域问题
"""
from http.server import HTTPServer, SimpleHTTPRequestHandler
import urllib.request
import urllib.parse
import json
import os
import sys

# API配置
API_BASE = 'http://nocapi.inner.sdns.ksyun.com/nocapi'
ACCESS_TOKEN = '1577105561a832b4beb6791ab9ee7e8d'

class ProxyHandler(SimpleHTTPRequestHandler):
    """代理请求处理器"""
    
    def do_OPTIONS(self):
        """处理OPTIONS预检请求"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Access-Token')
        self.end_headers()
    
    def do_GET(self):
        """处理GET请求"""
        if self.path.startswith('/api/'):
            self.handle_proxy_request('GET')
        else:
            super().do_GET()
    
    def do_POST(self):
        """处理POST请求"""
        if self.path.startswith('/api/'):
            self.handle_proxy_request('POST')
        else:
            super().do_POST()
    
    def handle_proxy_request(self, method):
        """处理代理请求"""
        try:
            # 移除 /api 前缀
            api_path = self.path[4:]
            url = f'{API_BASE}{api_path}'
            
            print(f'[代理请求] {method} {url}')
            
            # 读取请求体
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length) if content_length > 0 else None
            
            # 构建请求
            req = urllib.request.Request(url, data=body, method=method)
            
            # 添加请求头
            req.add_header('Content-Type', 'application/json')
            req.add_header('Access-Token', ACCESS_TOKEN)
            
            # 发送请求
            with urllib.request.urlopen(req, timeout=30) as response:
                response_data = response.read()
                response_text = response_data.decode('utf-8')
                
                print(f'[响应成功] 状态码: {response.status}')
                print(f'[响应数据] {response_text[:200]}...')
                
                # 返回响应
                self.send_response(response.status)
                self.send_header('Content-Type', 'application/json; charset=utf-8')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
                self.send_header('Access-Control-Allow-Headers', 'Content-Type, Access-Token')
                self.end_headers()
                self.wfile.write(response_data.encode('utf-8'))
                
        except urllib.error.HTTPError as e:
            print(f'[HTTP错误] {e.code} - {e.reason}')
            self.send_response(e.code)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            error_data = json.dumps({
                'code': e.code,
                'msg': f'HTTP Error {e.code}: {e.reason}',
                'data': None
            })
            self.wfile.write(error_data.encode('utf-8'))
            
        except urllib.error.URLError as e:
            print(f'[URL错误] {e.reason}')
            self.send_response(500)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            error_data = json.dumps({
                'code': 500,
                'msg': f'连接失败: {e.reason}',
                'data': None
            })
            self.wfile.write(error_data.encode('utf-8'))
            
        except Exception as e:
            print(f'[未知错误] {str(e)}')
            self.send_response(500)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            error_data = json.dumps({
                'code': 500,
                'msg': f'服务器错误: {str(e)}',
                'data': None
            })
            self.wfile.write(error_data.encode('utf-8'))
    
    def log_message(self, format, *args):
        """自定义日志输出"""
        print(f'[访问日志] {self.address_string()} - {format % args}')

def run_proxy_server(port=8080):
    """启动代理服务器"""
    server_address = ('', port)
    httpd = HTTPServer(server_address, ProxyHandler)
    
    print('=' * 60)
    print('  API代理服务器已启动')
    print('=' * 60)
    print(f'  服务地址: http://localhost:{port}')
    print(f'  主页面: http://localhost:{port}/standalone.html')
    print(f'  API测试: http://localhost:{port}/api-test-prod.html')
    print(f'')
    print(f'  代理路径: /api/* -> {API_BASE}/*')
    print('=' * 60)
    print(f'\n按 Ctrl+C 停止服务器\n')
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\n\n服务器已停止')
        httpd.shutdown()

if __name__ == '__main__':
    # 切换到项目目录
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    run_proxy_server(8080)
