# API域名解析说明

## ⚠️ 重要提示

根据接口文档说明：

### 测试环境
```
服务域名: nocapi.inner.sdns.ksyun.com
```

**测试环境需配置host:**
```
10.69.77.238  nocapi.inner.sdns.ksyun.com
```

### 生产环境
```
服务域名: nocapi.inner.sdns.ksyun.com
```

生产环境也需要配置host才能访问。

---

## 🔧 配置hosts文件步骤

### Windows系统

1. **以管理员身份**打开记事本

2. **打开hosts文件**：
   ```
   C:\Windows\System32\drivers\etc\hosts
   ```

3. **在文件末尾添加**（根据环境）：
   
   **测试环境**：
   ```
   10.69.77.238  nocapi.inner.sdns.ksyun.com
   ```
   
   **生产环境**：
   ```
   10.69.77.238  nocapi.inner.sdns.ksyun.com
   ```

4. **保存文件**

5. **刷新DNS缓存**：
   ```bash
   ipconfig /flushdns
   ```

---

## 📝 正确的hosts配置示例

```
# Copyright (c) 1993-2009 Microsoft Corp.
#
# This is a sample HOSTS file used by Microsoft TCP/IP for Windows.
#
# 127.0.0.1       localhost
# ::1             localhost

# ====================================
# 项目看板API域名配置
# ====================================
10.69.77.238  nocapi.inner.sdns.ksyun.com
```

---

## ✅ 验证配置

配置hosts后，执行以下命令测试：

```bash
# 测试域名解析
ping nocapi.inner.sdns.ksyun.com

# 应该显示来自 10.69.77.238 的响应
```

---

## 🚀 配置完成后测试

### 1. 使用cURL命令测试
```bash
curl -X POST "https://nocapi.inner.sdns.ksyun.com/nocapi/interface/project_management/query_list_by_page" ^
  -H "Content-Type: application/json" ^
  -H "Access-Token: 1577105561a832b4beb6791ab9ee7e8d" ^
  -d "{\"page\":1,\"page_size\":20}"
```

### 2. 使用Postman测试
- URL: `https://nocapi.inner.sdns.ksyun.com/nocapi/interface/project_management/query_list_by_page`
- Method: POST
- Headers:
  - `Content-Type`: `application/json`
  - `Access-Token`: `1577105561a832b4beb6791ab9ee7e8d`
- Body:
  ```json
  {
    "page": 1,
    "page_size": 20
  }
  ```

---

## ❓ 如果还是无法访问

可能的原因：

1. **IP地址错误** - 联系NOC产研确认正确的IP地址
2. **VPN连接** - 可能需要连接到公司内网VPN
3. **防火墙限制** - 检查是否有网络限制
4. **Token错误** - 确认Token是否正确

---

## 📞 联系方式

如有问题请联系：
- **NOC产研同学**：确认API地址、IP、Token
- **网络组**：确认域名解析和网络配置

---

**当前配置**：
- API域名: `nocapi.inner.sdns.ksyun.com`
- IP地址: `10.69.77.238`
- Token: `1577105561a832b4beb6791ab9ee7e8d`
