@echo off
cd /d "%~dp0"
echo 正在启动项目时效数据统计看板...
echo.
echo Token已配置为生产环境Token
echo.

REM 检查node_modules是否存在
if not exist "node_modules\vite\package.json" (
    echo 正在安装依赖...
    call npm install
    if errorlevel 1 (
        echo 依赖安装失败！
        pause
        exit /b 1
    )
)

echo 正在启动开发服务器...
echo.
echo ========================================
echo 项目访问地址:
echo - 本地访问: http://localhost:5173
echo - 网络访问: http://10.232.19.79:5173
echo ========================================
echo.

REM 尝试使用npx启动
npx vite@latest dev --host 0.0.0.0 --port 5173

if errorlevel 1 (
    echo npx启动失败，尝试直接使用node...
    node node_modules\vite\bin\vite.js --host 0.0.0.0 --port 5173
)

pause
