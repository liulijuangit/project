// API配置和类型定义

// 环境配置：生产环境
const IS_PRODUCTION = true;

// API基础配置
export const API_CONFIG = {
  // NOC-API服务
  NOCAPI: {
    baseUrl: IS_PRODUCTION
      ? 'http://localhost:3000/api'  // 使用独立代理服务器
      : 'http://localhost:3000/api', // 开发环境使用独立代理服务器
    testHost: '10.69.77.238 nocapi.inner.sdns.ksyun.com',
  },
  // NOC服务
  NOC: {
    testBaseUrl: 'http://test.tnoc.ksyun.com',
    prodBaseUrl: 'https://noc.ksyun.com',
    baseUrl: IS_PRODUCTION ? 'https://noc.ksyun.com' : 'http://test.tnoc.ksyun.com',
  },
};

// API接口路径
export const API_PATHS = {
  // NOC-API接口
  getProjectList: '/interface/project_management/query_list_by_page',
  getResVerifyLog: '/interface/project_management/query_res_verify_log',
  getHighFaultServers: '/interface/fault_list/history/filter_servers_with_min_n_faults_in_past_week',
  getMoveOutServers: '/interface/case/misc/list_in_progress_move_out_server_sns',
  
  // NOC接口
  createReduceInfo: '/interface/create-reduce-info',
  updateReduceInfo: '/interface/update-reduce-info',
  restQuery: '/interface/rest',
};

// 请求参数类型
export interface ProjectListParams {
  page: number;
  page_size: number;
  project_id?: number;
  customer?: number;
  idc_id?: number;
  status_id?: number;
  creator?: string;
}

export interface RestQueryParams {
  access_token: string;
  tablename: string;
  header: string;
  conditions?: Record<string, any>;
  start: number;
  size: number;
  order?: string;
}

// 响应类型
export interface NocApiResponse<T> {
  code: number;
  msg: string;
  data: T;
  request_id: string;
}

export interface NocApiResponseList<T> {
  code: number;
  msg: string;
  data: T[];
  request_id: string;
}

export interface NocResponse<T> {
  status: boolean;
  msg: string;
  data?: T;
}

export interface NocDataTableResponse {
  draw: number;
  data: any[];
  recordsTotal: string;
  recordsFiltered: string;
  status: boolean;
  msg?: string;
}

// 项目类型（需要根据实际返回格式调整）
export interface Project {
  Id: number;
  ProjectId?: number;
  ProjectName?: string;
  CustomerId?: number;
  CustomerName?: string;
  IdcId?: number;
  IdcName?: string;
  ProjectType?: string;
  StartTime?: string;
  EndTime?: string;
  Creator?: string;
  Status?: string;
  StatusId?: number;
  ProcessId?: number;
  OperatorId?: number;
  OperatorName?: string;
  OperationType?: string;
  OperationRemark?: string;
  OperationDetail?: string;
  CreateTime?: string;
  UpdateTime?: string;
}

// 服务器信息类型
export interface ServerInfo {
  id: string;
  sn: string;
  hostname: string;
  status: string;
  idc: string;
  rack: string;
  product: string;
  asset_number: string;
  height: string;
  depart_id: string;
  depart_product_id: string;
  asset_belong: string;
  is_sell: string;
  col: string;
  power_consume: string;
  event: string;
  suit: string;
  model: string;
  cpu: string;
  memory: string;
  harddisk: string | null;
  ssd: string | null;
  networkcard: string | null;
  gpu: string | null;
  fpga: string | null;
  raid: string | null;
  riser: string | null;
}

// 配件信息类型
export interface AccessoryInfo {
  id: string;
  container: string;
  manufacturer: string;
  kind: string;
  avl_model: string;
  idc: string;
  model: string;
  product: string;
  amount: string;
  unallocated_amount: string;
  adjust: string;
  processing_amount: string;
  broken_amount: string;
  desc: string;
  asset_belong: string;
  accessory_type: string;
  reserve_amount: string;
  manufacturer_id: string;
  total: string;
}
