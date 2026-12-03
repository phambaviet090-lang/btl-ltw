import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 15000,
});

// Tự động gửi token khi gọi API cần xác thực
api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem('accessToken');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Xử lý lỗi API tập trung
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            'Không thể kết nối đến máy chủ';

        return Promise.reject(new Error(message));
    }
);

export default api;
