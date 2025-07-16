import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_BASE_URL, // your API base URL
  timeout: 10000, // 10 sec timeout (optional)
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    console.log('📡 [Request]', JSON.stringify({
      url: config.url,
      method: config.method,
      headers: config.headers,
      data: config.data
    }, null, 2));
    return config;
  },
  (error) => {
    console.error('❌ [Request Error]', error);
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    console.log('✅ [Response]', JSON.stringify({
      url: response.config.url,
      status: response.status,
      data: response.data
    }, null, 2));
    return response;
  },
  (error) => {
    console.error('❌ [Response Error]', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;
