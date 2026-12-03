import api from './api';

const authService = {
    // Đăng nhập
    login: async (data) => {
        const response = await api.post('/auth/login', data);
        return response.data;
    },

    // Đăng ký
    register: async (data) => {
        const response = await api.post('/auth/register', data);
        return response.data;
    },

    // Lấy thông tin người dùng hiện tại
    getMe: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },

    // Đăng xuất
    logout: async () => {
        const response = await api.post('/auth/logout');
        return response.data;
    },
};

export default authService;