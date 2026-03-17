import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import {
  API_CONFIG,
  API_PATHS,
  NocApiResponse,
  NocApiResponseList,
  NocResponse,
  NocDataTableResponse,
  ProjectListParams,
  RestQueryParams,
  Project,
  ServerInfo,
  AccessoryInfo,
} from './config';

// 创建API实例
const createApiInstance = (baseURL: string, token?: string): AxiosInstance => {
  const instance = axios.create({
    baseURL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      if (token) {
        if (baseURL.includes('nocapi')) {
          // NOC-API服务使用header传token
          config.headers['Access-Token'] = token;
        }
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // 响应拦截器
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    (error) => {
      console.error('API请求失败:', error);
      return Promise.reject(error);
    }
  );

  return instance;
};

// NOC-API服务实例
const nocapiClient = createApiInstance(API_CONFIG.NOCAPI.baseUrl);

// NOC服务实例
const nocClient = createApiInstance(API_CONFIG.NOC.testBaseUrl);

// API服务类
class ApiService {
  // 获取Access-Token（从localStorage或环境变量获取）
  private getNocApiToken(): string | undefined {
    return localStorage.getItem('nocapi_token') || undefined;
  }

  private getNocToken(): string {
    const token = localStorage.getItem('noc_token');
    if (!token) {
      throw new Error('NOC access_token未配置，请联系NOC产研同学获取');
    }
    return token;
  }

  // ==================== NOC-API接口 ====================

  /**
   * 获取项目列表
   */
  async getProjectList(params: ProjectListParams): Promise<any[]> {
    const response = await nocapiClient.post<NocApiResponse<any>>(
      API_PATHS.getProjectList,
      params,
      {
        headers: {
          'Access-Token': this.getNocApiToken(),
        },
      }
    );

    if (response.data.code === 0) {
      // API返回格式可能是数组或对象，需要适配
      const data = response.data.data;
      if (Array.isArray(data)) {
        return data;
      } else if (data && typeof data === 'object') {
        // 如果返回的是对象，尝试提取list或data字段
        return data.list || data.data || [];
      }
      return [];
    } else {
      throw new Error(response.data.msg || '获取项目列表失败');
    }
  }

  /**
   * 获取项目资源核查日志列表
   */
  async getResVerifyLog(): Promise<Project[]> {
    const response = await nocapiClient.get<NocApiResponseList<Project>>(
      API_PATHS.getResVerifyLog,
      {
        headers: {
          'Access-Token': this.getNocApiToken(),
        },
      }
    );

    if (response.data.code === 0) {
      return response.data.data;
    } else {
      throw new Error(response.data.msg || '获取资源核查日志失败');
    }
  }

  /**
   * 获取高频故障服务器
   */
  async getHighFaultServers(serverIds: number[], minFaultCount: number): Promise<any[]> {
    const response = await nocapiClient.post<NocApiResponse<any[]>>(
      API_PATHS.getHighFaultServers,
      {
        server_ids: serverIds,
        min_fault_count: minFaultCount,
      },
      {
        headers: {
          'Access-Token': this.getNocApiToken(),
        },
      }
    );

    if (response.data.code === 0) {
      return response.data.data;
    } else {
      throw new Error(response.data.msg || '获取高频故障服务器失败');
    }
  }

  /**
   * 获取正在进行服务器迁出的SN列表
   */
  async getMoveOutServerSns(): Promise<string[]> {
    const response = await nocapiClient.get<NocApiResponse<string[]>>(
      API_PATHS.getMoveOutServers,
      {
        headers: {
          'Access-Token': this.getNocApiToken(),
        },
      }
    );

    if (response.data.code === 0) {
      return response.data.data;
    } else {
      throw new Error(response.data.msg || '获取迁出服务器列表失败');
    }
  }

  // ==================== NOC接口 ====================

  /**
   * 通用REST查询
   */
  async restQuery(params: RestQueryParams): Promise<NocDataTableResponse> {
    const response = await nocClient.post<NocDataTableResponse>(
      API_PATHS.restQuery,
      params
    );

    if (response.data.status) {
      return response.data;
    } else {
      throw new Error(response.data.msg || '查询失败');
    }
  }

  /**
   * 查询配件库存
   */
  async getAccessoryInfo(params: Partial<RestQueryParams>): Promise<NocDataTableResponse> {
    return this.restQuery({
      access_token: this.getNocToken(),
      tablename: 'accessory_info',
      header: 'id,container,manufacturer,kind,avl_model,idc,model,product,amount,unallocated_amount,adjust,processing_amount,broken_amount,total,desc,asset_belong',
      start: 0,
      size: 200,
      order: 'id DESC',
      ...params,
    });
  }

  /**
   * 查询服务器信息
   */
  async getServerInfo(params: Partial<RestQueryParams>): Promise<NocDataTableResponse> {
    return this.restQuery({
      access_token: this.getNocToken(),
      tablename: 'server_info',
      header: 'id,sn,hostname,status,idc,rack,product,asset_number,height,depart_id,depart_product_id,asset_belong,is_sell,col,power_consume,event,suit,model,cpu,memory,harddisk,ssd,networkcard,gpu,fpga,raid,riser',
      start: 0,
      size: 200,
      order: 'id DESC',
      ...params,
    });
  }

  /**
   * 创建裁撤信息
   */
  async createReduceInfo(data: any): Promise<NocResponse<void>> {
    const response = await nocClient.post<NocResponse<void>>(
      API_PATHS.createReduceInfo,
      {
        access_token: this.getNocToken(),
        info: data,
      }
    );

    if (response.data.status) {
      return response.data;
    } else {
      throw new Error(response.data.msg || '创建裁撤信息失败');
    }
  }

  /**
   * 更新裁撤信息
   */
  async updateReduceInfo(data: any): Promise<NocResponse<void>> {
    const response = await nocClient.post<NocResponse<void>>(
      API_PATHS.updateReduceInfo,
      {
        access_token: this.getNocToken(),
        info: data,
      }
    );

    if (response.data.status) {
      return response.data;
    } else {
      throw new Error(response.data.msg || '更新裁撤信息失败');
    }
  }
}

// 导出单例
export const apiService = new ApiService();
export default apiService;
