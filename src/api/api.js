import axios from 'axios';
import { useUserStore } from '@/store/userStore';

// 创建axios实例
const axiosInstance = axios.create({
    baseURL: 'http://114.132.175.147:8100', // 设置基本URL
    timeout: 5000 // 设置请求超时时间
});

// 请求拦截器
axiosInstance.interceptors.request.use(
    config => {
        // 在发送请求之前做一些处理，例如添加认证信息、设置请求头等
        const userStore = useUserStore();
        const token = userStore.token;
        if (typeof token === 'string' && token.length > 0) {
            config.headers.token = token;
        }
        return config;
    },
    error => {
        // 处理请求错误
        console.error('Request Error:', error);
        return Promise.reject(error);
    }
);


const api = {
    async register(username, password, avatarUrl, role, storeName) {
        const formData = new FormData();
        formData.append('name', username);
        formData.append('password', password);
        formData.append('imagePath', avatarUrl);
        formData.append('role', Number(role));
        if (role == '2') {
            formData.append('storeName', storeName);
        }
        const response = await axiosInstance.post('/order-account/register', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    async login(username, password, role) {
        const formData = new FormData();
        formData.append('name', username);
        formData.append('password', password);
        formData.append('role', Number(role));
        const response = await axiosInstance.post('/order-account/login', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },

    async getUserInfo(token) {
        const response = await axiosInstance.get('/order-account/info', {
            headers: {
                'Content-Type': 'application/json',
                'token': token,
            }
        });
        return response.data;
    },

    /**
     * 
     * @param {*} username 账号名称（登录时使用）
     * @param {*} avatarUrl 账号头像链接
     * @returns 
     */
    async editUserInfo(username, avatarUrl) {
        const formData = new FormData();
        if (username != null && username != '') {
            formData.append('name', username);
        }
        if (avatarUrl != null && avatarUrl != '') {
            formData.append('imagePath', avatarUrl);
        }
        const response = await axiosInstance.put('/order-account/edit', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        return response.data;
    },

    async uploadFile(file) {
        // 文件服务器地址
        const fileHost = 'http://114.132.175.147:8081';
        const formData = new FormData();
        formData.append('file', file);
        const rsp = await axiosInstance.post('/order-account/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
        });
        // console.log('上传结果', rsp.data);
        if (rsp.data.code == 200) {
            return fileHost + rsp.data.data;
        }
        return null;
    }
};

export default api;