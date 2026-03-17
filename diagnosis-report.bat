@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ========================================
echo   项目API连接问题诊断报告
echo ========================================
echo.

echo🔍 问题诊断结果:
echo ====================
echo 1.网络连通性: ✅正常 (能ping通)
echo 2. HTTPS端口(443):❌连接被拒绝 
echo 3. HTTP端口(80):   ✅端口开放
echo.
echo💡论: API服务器的HTTPS服务未运行或配置错误
echo.

echo🛠️ 解决方案:
echo ====================
echo 方案一: 使用HTTP地址测试
echo   - 修改API地址为: http://nocapi.inner.sdns.ksyun.com/nocapi
echo   - 适用于内网环境测试
echo.
echo 方案二:NOC产研团队
echo   -确认HTTPS服务状态
echo   - 获取正确的API访问地址
echo   - 确认Token有效性
echo.
echo 方案三: 使用代理服务器
echo   - 通过公司代理访问外网
echo   -配置hosts文件解析
echo.

echo📋建操作步骤:
echo ====================
echo 1.立即联系NOC产研同学确认:
echo    - API服务当前状态
echo    -正确的访问地址和端口
echo    - Token是否仍然有效
echo.
echo 2. 获取以下信息:
echo    - API完整地址 (HTTP/HTTPS)
echo    -端口号
echo    -认证方式
echo    -接口文档
echo.

echo⚠  当前状态:
echo ====================
echo 项目看板前端功能正常
echo API连接存在问题需要后端支持
echo可以先使用静态数据演示功能
echo.

echo按任意键退出...
pause >nul