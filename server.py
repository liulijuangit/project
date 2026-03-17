#!/usr/bin/env python3
"""
简易HTTP服务器 - 用于预览项目看板
"""
import http.server
import socketserver
import webbrowser
import os
import sys

# 配置
PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    
    def end_headers(self):
        # 添加CORS头，允许跨域
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')
        super().end_headers()

def main():
    os.chdir(DIRECTORY)
    
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"")
        print(f"==========================================")
        print(f"  项目时效数据统计看板")
        print(f"==========================================")
        print(f"")
        print(f"  服务器地址:")
        print(f"  - 本地访问: http://localhost:{PORT}")
        print(f"  - API测试: http://localhost:{PORT}/api-test.html")
        print(f"  - 静态预览: http://localhost:{PORT}/preview.html")
        print(f"  - 修复版测试: http://localhost:{PORT}/api-test-fixed.html")
        print(f"")
        print(f"  按 Ctrl+C 停止服务器")
        print(f"")
        print(f"==========================================")
        print(f"")
        
        # 自动打开浏览器
        webbrowser.open(f'http://localhost:{PORT}/api-test-fixed.html')
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n服务器已停止")
            httpd.server_close()

if __name__ == "__main__":
    main()
