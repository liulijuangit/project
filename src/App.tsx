import { useState, useEffect, useMemo } from 'react';
import { Card, Button, Table, Typography, Loading, Select, Input } from 'tdesign-react';
import { DashboardIcon, SettingIcon, SearchIcon } from 'tdesign-icons-react';
import 'tdesign-react/esm/style/index.js';
import apiService from './api/service';

const { Title, Text } = Typography;
const { Option } = Select;

// 项目类型定义 - 匹配API文档的PascalCase字段
interface Project {
  Id: number;
  ProjectId?: number;
  ProcessId?: number;
  OperatorId?: number;
  OperatorName?: string;
  OperationType?: string;
  OperationRemark?: string;
  OperationDetail?: string;
  CreateTime?: string;
  UpdateTime?: string;
  ProjectName?: string;
  CustomerName?: string;
  IdcName?: string;
  Status?: string;
  StartTime?: string;
  EndTime?: string;
  Creator?: string;
}

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [tokenDialogVisible, setTokenDialogVisible] = useState(false);
  const [nocapiToken, setNocapiToken] = useState('1577105561a832b4beb6791ab9ee7e8d');
  
  // 筛选条件
  const [selectedOperator, setSelectedOperator] = useState<string>('');
  const [searchKeyword, setSearchKeyword] = useState<string>('');

  // 检查token配置
  useEffect(() => {
    const storedToken = localStorage.getItem('nocapi_token');
    if (!storedToken) {
      setTokenDialogVisible(true);
    } else {
      loadProjects();
    }
  }, []);

  // 获取项目列表
  const loadProjects = async () => {
    setLoading(true);
    try {
      const data = await apiService.getProjectList({ page: 1, page_size: 100 });
      setProjects(data);
      setFilteredProjects(data);
    } catch (error: any) {
      console.error('获取项目列表失败:', error);
      alert(error.message || '获取项目列表失败');
    } finally {
      setLoading(false);
    }
  };
  
  // 获取核查人列表（从项目数据中提取唯一的OperatorName）
  const operatorList = useMemo(() => {
    const operators = new Set<string>();
    projects.forEach(p => {
      if (p.OperatorName) {
        operators.add(p.OperatorName);
      }
    });
    return Array.from(operators).sort();
  }, [projects]);
  
  // 筛选项目
  useEffect(() => {
    let result = projects;
    
    // 按核查人筛选
    if (selectedOperator) {
      result = result.filter(p => p.OperatorName === selectedOperator);
    }
    
    // 按关键字搜索
    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      result = result.filter(p => 
        (p.ProjectName?.toLowerCase().includes(keyword)) ||
        (p.CustomerName?.toLowerCase().includes(keyword)) ||
        (p.OperatorName?.toLowerCase().includes(keyword))
      );
    }
    
    setFilteredProjects(result);
  }, [projects, selectedOperator, searchKeyword]);

  // 保存Token
  const handleSaveToken = () => {
    if (!nocapiToken.trim()) {
      alert('请输入Token');
      return;
    }
    localStorage.setItem('nocapi_token', nocapiToken.trim());
    setTokenDialogVisible(false);
    loadProjects();
  };

  // 表格列定义 - 增加核查人列
  const columns = [
    { colKey: 'Id', title: 'ID', width: 80 },
    { colKey: 'ProjectName', title: '项目名称', width: 200 },
    { colKey: 'CustomerName', title: '客户', width: 150 },
    { colKey: 'IdcName', title: '机房', width: 100 },
    { colKey: 'Status', title: '状态', width: 100 },
    { colKey: 'StartTime', title: '开始时间', width: 150 },
    { colKey: 'Creator', title: '创建人', width: 100 },
    { colKey: 'OperatorName', title: '核查人', width: 120 },
    { colKey: 'OperationType', title: '操作类型', width: 150 },
  ];

  return (
    <div style={{ padding: '20px', background: '#f5f5f5', minHeight: '100vh' }}>
      {/* Token配置弹窗 */}
      {tokenDialogVisible && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <Card style={{ width: 500, padding: 20 }}>
            <Title level="h4">配置API Token</Title>
            <div style={{ margin: '20px 0' }}>
              <label>NOC-API Access-Token:</label>
              <input
                type="text"
                value={nocapiToken}
                onChange={(e) => setNocapiToken(e.target.value)}
                style={{ width: '100%', padding: 8, marginTop: 8 }}
              />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <Button onClick={() => setTokenDialogVisible(false)}>取消</Button>
              <Button theme="primary" onClick={handleSaveToken}>保存</Button>
            </div>
          </Card>
        </div>
      )}

      {/* 页面标题 */}
      <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Title level="h3"><DashboardIcon /> 项目时效数据统计看板</Title>
          <Text style={{ color: '#999' }}>实时监控项目状态</Text>
        </div>
        <Button icon={<SettingIcon />} onClick={() => setTokenDialogVisible(true)}>
          配置Token
        </Button>
      </div>

      {/* 统计卡片 */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 20 }}>
          <div style={{ flex: 1, textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 32, fontWeight: 'bold', color: '#0052D9' }}>{filteredProjects.length}</div>
            <div style={{ color: '#666' }}>筛选后项目数</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 32, fontWeight: 'bold', color: '#00A870' }}>
              {new Set(projects.map(p => p.IdcName).filter(Boolean)).size}
            </div>
            <div style={{ color: '#666' }}>机房数</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 32, fontWeight: 'bold', color: '#ED7B2F' }}>
              {new Set(projects.map(p => p.CustomerName).filter(Boolean)).size}
            </div>
            <div style={{ color: '#666' }}>客户数</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center', padding: 20 }}>
            <div style={{ fontSize: 32, fontWeight: 'bold', color: '#0052D9' }}>
              {operatorList.length}
            </div>
            <div style={{ color: '#666' }}>核查人数</div>
          </div>
        </div>
      </Card>

      {/* 筛选区域 */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span>核查人:</span>
            <Select
              value={selectedOperator}
              onChange={(value) => setSelectedOperator(value as string)}
              style={{ width: 200 }}
              placeholder="请选择核查人"
              clearable
            >
              <Option value="">全部</Option>
              {operatorList.map((operator) => (
                <Option key={operator} value={operator}>
                  {operator}
                </Option>
              ))}
            </Select>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span>搜索:</span>
            <Input
              value={searchKeyword}
              onChange={(value) => setSearchKeyword(value as string)}
              placeholder="搜索项目/客户/核查人"
              style={{ width: 250 }}
              prefixIcon={<SearchIcon />}
              clearable
            />
          </div>
          
          <div style={{ marginLeft: 'auto' }}>
            <span style={{ color: '#666' }}>
              共 {projects.length} 个项目，筛选后 {filteredProjects.length} 个
            </span>
          </div>
        </div>
      </Card>

      {/* 加载状态 */}
      {loading && (
        <div style={{ textAlign: 'center', padding: 50 }}>
          <Loading loading={loading} text="加载中..." />
        </div>
      )}

      {/* 项目列表 */}
      {!loading && (
        <Card title="项目明细列表">
          <Table
            data={filteredProjects}
            columns={columns}
            rowKey="Id"
            stripe
            hover
            pagination={{
              defaultCurrent: 1,
              defaultPageSize: 10,
              total: filteredProjects.length,
              showJumper: true,
            }}
          />
        </Card>
      )}

      {!loading && filteredProjects.length === 0 && (
        <Card>
          <div style={{ textAlign: 'center', padding: 50 }}>
            <Text>{projects.length > 0 ? '没有符合筛选条件的项目' : '暂无数据，请先配置Token'}</Text>
          </div>
        </Card>
      )}
    </div>
  );
}

export default App;
