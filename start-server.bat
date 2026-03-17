@echo off
cd /d "%~dp0"

echo ==========================================
echo   启动项目时效数据统计看板服务器
echo ==========================================
echo.

REM 检查Python是否安装
python --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到Python，请先安装Python
    echo.
    echo 下载地址: https://www.python.org/downloads/
    echo.
    pause
    exit /b 1
)

echo [提示] 正在启动Python HTTP服务器...
echo.
echo 访问地址:
echo   - 本地访问: http://localhost:5173
echo   - API测试页: http://localhost:5173/api-test.html
echo   - 静态预览页: http://localhost:5173/preview.html
echo.
echo ==========================================
echo.

REM 启动服务器
python server.py

pause
