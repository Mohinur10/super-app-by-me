import axios, { type AxiosError } from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://staging-api.savat.app/v2';

// In-memory token storage to prevent multiple refresh calls
let isRefreshing = false;
let failedQueue: { resolve: (value?: unknown) => void; reject: (reason?: any) => void }[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Request Deduplication
const pendingRequests = new Map<string, AbortController>();

const generateRequestKey = (config: any) => {
  return `${config.method}:${config.url}?${JSON.stringify(config.params)}:${JSON.stringify(config.data)}`;
};

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  }
});

apiClient.interceptors.request.use(
  (config) => {
    if (!navigator.onLine) {
      return Promise.reject(new Error('Internet connection lost.'));
    }

    // Deduplication logic
    const requestKey = generateRequestKey(config);
    if (pendingRequests.has(requestKey)) {
      pendingRequests.get(requestKey)?.abort();
    }
    const controller = new AbortController();
    config.signal = controller.signal;
    pendingRequests.set(requestKey, controller);

    const token = localStorage.getItem('savat_access_token');
    const language = localStorage.getItem('savat_language') || 'uz';

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers['Accept-Language'] = language;

    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => {
    const requestKey = generateRequestKey(response.config as any);
    pendingRequests.delete(requestKey);
    return response.data;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as any & { _retry?: boolean };
    
    if (originalRequest) {
      const requestKey = generateRequestKey(originalRequest);
      pendingRequests.delete(requestKey);
    }

    if (axios.isCancel(error)) {
      console.log('Request canceled', error.message);
      return Promise.reject(error);
    }

    if (error.message === 'Internet connection lost.') {
      // Offline handler
      console.error('Network offline');
      // Could dispatch event to show toast
      return Promise.reject(error);
    }

    if (!error.response) {
      console.error('Network error or timeout');
      // Retry policy for network errors
      if (originalRequest && !originalRequest._retry) {
        originalRequest._retry = true;
        // Simple 1-time retry
        return apiClient(originalRequest);
      }
      return Promise.reject(error);
    }

    const { status } = error.response;

    if (status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = 'Bearer ' + token;
          return apiClient(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem('savat_refresh_token');
        if (!refreshToken) throw new Error('No refresh token');

        // Note: Replace with actual refresh endpoint
        const response = await axios.post(`${API_URL}/auth/refresh`, { refresh_token: refreshToken });
        const newToken = response.data?.access_token;
        
        localStorage.setItem('savat_access_token', newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        processQueue(null, newToken);
        return apiClient(originalRequest);
      } catch (err) {
        processQueue(err, null);
        localStorage.removeItem('savat_access_token');
        localStorage.removeItem('savat_refresh_token');
        window.dispatchEvent(new Event('auth:logout'));
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    if (status === 403) {
      console.error('Forbidden action');
      window.dispatchEvent(new Event('auth:forbidden'));
    }

    if (status >= 500) {
      console.error('Server error');
      window.dispatchEvent(new Event('api:server_error'));
    }

    return Promise.reject(error);
  }
);
