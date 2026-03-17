#!/usr/bin/env python3
"""
API连接测试脚本
"""
import requests
import json
import sys

def test_api_connection():
    url = "http://nocapi.inner.sdns.ksyun.com/nocapi/interface/project_management/query_list_by_page"
    headers = {
        "Content-Type": "application/json",
        "Access-Token": "1577105561a832b4beb6791ab9ee7e8d"
    }
    data = {
        "page": 1,
        "page_size": 5
    }
    
    print("🔍正在测试API连接...")
    print(f"URL: {url}")
    print(f"Token: {headers['Access-Token'][:10]}...")
    print()
    
    try:
        response = requests.post(url, headers=headers, json=data, timeout=30, verify=False)
        
        print(f"✅ 请求成功!")
        print(f"状态码: {response.status_code}")
        print(f"响应头: {dict(response.headers)}")
        print()
        
        try:
            json_data = response.json()
            print("📋 JSON响应:")
            print(json.dumps(json_data, indent=2, ensure_ascii=False))
            
            if 'code' in json_data:
                if json_data['code'] == 0:
                    print("🎉 API调用成功!")
                    if 'data' in json_data and json_data['data']:
                        print(f"📊 返回 {len(json_data['data'])}条记录")
                else:
                    print(f"⚠️  API返回错误: {json_data.get('msg', '未知错误')}")
                    
        except json.JSONDecodeError as e:
            print("❌响应不是有效的JSON格式")
            print(f"响应内容 (前500字符):")
            print(response.text[:500])
            
    except requests.exceptions.SSLError as e:
        print("❌ SSL证书错误")
        print("可能原因: 证书不受信任或过期")
        print(f"详细信息: {str(e)}")
        
    except requests.exceptions.ConnectionError as e:
        print("❌连接错误")
        print("可能原因:网络不通或防火墙阻止")
        print(f"详细信息: {str(e)}")
        
    except requests.exceptions.Timeout as e:
        print("❌ 请求超时")
        print("可能原因: 服务器响应过慢")
        print(f"详细信息: {str(e)}")
        
    except requests.exceptions.RequestException as e:
        print("❌ 请求异常")
        print(f"详细信息: {str(e)}")
        
    except Exception as e:
        print("❌ 未知错误")
        print(f"详细信息: {str(e)}")

if __name__ == "__main__":
    test_api_connection()