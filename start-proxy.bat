@echo off
cd /d "%~dp0"

echo ==========================================
echo   启动API代理服务器
echo ==========================================
echo.
echo 代理服务器会解决浏览器CORS跨域问题
echo 将 /api/* 请求转发到生产环境API
echo.
echo 访问地址:
echo   - 主页面: http://localhost:8080/standalone.html
echo   - API测试: http://localhost:8080/api-test-prod.html
echo.
echo ==========================================
echo.

python proxy-server.py

pause
