import axios from 'axios'
import type { AxiosRequestConfig, AxiosError } from 'axios'
import type { AxiosResponse, AxiosInstance, InternalAxiosRequestConfig } from 'axios'

const baseurl = "http://api.linghan.us.ci";

interface ApiResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}

class ApiError extends Error {
  code: number;
  data: any;

  constructor(message: string, code: number, data: any) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.data = data;
  }
}

const createAxiosInstance = (baseURL: string): AxiosInstance => {
  const instance = axios.create({
    baseURL: baseURL,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    },
    withCredentials: true 
  });

  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = localStorage.getItem('auth_token') || localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      if (config.method?.toUpperCase() === 'GET') {
        config.params = {
          ...config.params,
          _t: Date.now()
        };
      }

      return config;
    },
    (error: AxiosError) => {
      return Promise.reject(error);
    }
  );

  instance.interceptors.response.use(
    (response: AxiosResponse<ApiResponse>) => {
      const { data: responseData } = response;
      if (responseData &&
        'code' in responseData &&
        'msg' in responseData) {
        if (responseData.code === 1) {
          return responseData.data;
        } else if (responseData.code === 0 || responseData.code === -1) {
          return Promise.reject(new ApiError(responseData.msg, responseData.code, responseData.data));
        }
      }
      return response;
    },
    (error: AxiosError) => {
      let errorMessage = '请求失败';
      let errorCode = 500;

      if (error.response) {
        const { status, data } = error.response;
        errorCode = status;
        switch (status) {
          case 400:
            errorMessage = '请求参数错误';
            break;
          case 401:
            errorMessage = '未授权，请重新登录';
            break;
          case 403:
            errorMessage = '拒绝访问';
            break;
          case 404:
            errorMessage = '请求的资源不存在';
            break;
          case 500:
            errorMessage = '服务器内部错误';
            break;
          default:
            errorMessage = `服务器错误: ${status}`;
        }

        if (data && typeof data === 'object' && 'msg' in data) {
          errorMessage = (data as any).msg || errorMessage;
        }
      } else if (error.request) {
        errorMessage = '网络连接异常，请检查网络';
      } else {
        errorMessage = error.message;
      }

      return Promise.reject(new ApiError(errorMessage, errorCode, null));
    }
  );

  return instance;
};
const http = createAxiosInstance(baseurl);

const normalizeRequestUrl = (url: string): string => {
  const normalizedBase = baseurl.replace(/\/+$/, '');
  if (normalizedBase.endsWith('/api') && url.startsWith('/api/')) {
    return url.replace(/^\/api/, '');
  }
  return url;
};

/**
 * 封装 GET 请求
 * @param url 请求地址
 * @param params 请求参数
 * @param config 其他 Axios 配置
 * @returns Promise<T>
 */
const get = <T = any>(
  url: string,
  params?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> => {
  return http.get(normalizeRequestUrl(url), { params, ...config });
};

/**
 * 封装 POST 请求
 * @param url 请求地址
 * @param data 请求体数据
 * @param config 其他 Axios 配置
 * @returns Promise<T>
 */
const post = <T = any>(
  url: string,
  data?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> => {
  return http.post(normalizeRequestUrl(url), data, config);
};

/**
 * 封装 PUT 请求
 * @param url 请求地址
 * @param data 请求体数据
 * @param config 其他 Axios 配置
 * @returns Promise<T>
 */
const put = <T = any>(
  url: string,
  data?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> => {
  return http.put(normalizeRequestUrl(url), data, config);
};

/**
 * 封装 DELETE 请求
 * @param url 请求地址
 * @param params 请求参数
 * @param config 其他 Axios 配置
 * @returns Promise<T>
 */
const del = <T = any>(
  url: string,
  params?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> => {
  return http.delete(normalizeRequestUrl(url), { params, ...config });
};

/**
 * 封装 PATCH 请求
 * @param url 请求地址
 * @param data 请求体数据
 * @param config 其他 Axios 配置
 * @returns Promise<T>
 */
const patch = <T = any>(
  url: string,
  data?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> => {
  return http.patch(normalizeRequestUrl(url), data, config);
};

/**
 * 上传文件
 * @param url 请求地址
 * @param file 文件对象
 * @param fieldName 文件字段名
 * @param extraData 其他表单数据
 * @returns Promise<T>
 */
const upload = <T = any>(
  url: string,
  file: File,
  fieldName: string = 'file',
  extraData: Record<string, any> = {}
): Promise<T> => {
  const formData = new FormData();
  formData.append(fieldName, file);

  Object.keys(extraData).forEach(key => {
    formData.append(key, extraData[key]);
  });

  return http.post(normalizeRequestUrl(url), formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
export const baseURL = baseurl;
export default {
  get,
  post,
  put,
  delete: del,
  patch,
  upload
};
