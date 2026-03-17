@echo off
echo ==========================================
echo   配置生产环境API域名解析
echo ==========================================
echo.

REM 检查管理员权限
net session >nul 2>&1
if errorlevel 1 (
    echo [错误] 需要管理员权限运行此脚本
    echo.
    echo 请右键点击此文件，选择"以管理员身份运行"
    echo.
    pause
    exit /b 1
)

echo [信息] 正在备份hosts文件...
copy "C:\Windows\System32\drivers\etc\hosts" "C:\Windows\System32\drivers\etc\hosts.backup" >nul
if errorlevel 1 (
    echo [警告] 备份失败，但继续执行...
) else (
    echo [成功] 已备份到 hosts.backup
)

echo.
echo [信息] 正在添加生产环境API域名配置...
echo.

REM 检查是否已存在配置
findstr /C:"nocapi.inner.sdns.ksyun.com" "C:\Windows\System32\drivers\etc\hosts" >nul
if errorlevel 1 (
    REM 不存在，添加新配置
    echo. >> "C:\Windows\System32\drivers\etc\hosts"
    echo ===================================== >> "C:\Windows\System32\drivers\etc\hosts"
    echo 项目看板API域名配置 - 生产环境 >> "C:\Windows\System32\drivers\etc\hosts"
    echo ===================================== >> "C:\Windows\System32\drivers\etc\hosts"
    echo 10.69.77.238  nocapi.inner.sdns.ksyun.com >> "C:\Windows\System32\drivers\etc\hosts"
    echo. >> "C:\Windows\System32\drivers\etc\hosts"
    echo [成功] 已添加生产环境API域名配置
) else (
    echo [信息] 生产环境API域名配置已存在，跳过添加
)

echo.
echo [信息] 正在刷新DNS缓存...
ipconfig /flushdns
if errorlevel 1 (
    echo [警告] DNS缓存刷新失败
) else (
    echo [成功] DNS缓存已刷新
)

echo.
echo ==========================================
echo   配置完成！
echo ==========================================
echo.
echo 配置内容：
echo   10.69.77.238  nocapi.inner.sdns.ksyun.com
echo.
echo 下一步：
echo   1. 测试域名解析: ping nocapi.inner.sdns.ksyun.com
echo   2. 使用curl命令测试API接口
echo   3. 或在Postman中测试
echo.
pause
