@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ========================================
echo   项目时效数据统计看板 - 一键诊断工具
echo ========================================
echo.

echo正在启动诊断服务...
echo.

REM启动Python服务器
python -m http.server 8080